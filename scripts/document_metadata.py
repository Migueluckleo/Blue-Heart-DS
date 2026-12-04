"""Read-only identities and amendment relationships for canonical and portable readers.

Legacy contract_id/amends/base_contract fields remain accepted, but never override
an explicit document identity. No design values or approval states are inferred.
"""
from __future__ import annotations
from copy import deepcopy


class MetadataError(ValueError):
    """An identity, alias or relationship cannot be resolved unambiguously."""


def is_amendment(meta, path=''):
    return bool(meta.get('amendment_id') or 'amendment' in path
                or 'amendment' in str(meta.get('type', '')))


def _list(value, field, path):
    if value is None:
        return []
    values = value if isinstance(value, list) else [value]
    if any(not isinstance(v, str) or not v.strip() for v in values):
        raise MetadataError(f'{path}: invalid {field}; expected IDs')
    return list(dict.fromkeys(values))


def normalize_document(metadata, path='', documents=None):
    """Return document_id, base_contract_id, applies_to, extends_amendment,
    aliases and status without modifying the source mapping.

    documents maps canonical paths to metadata (or ds_core parser records).
    Supply that context when resolving legacy path aliases or amendment chains.
    """
    documents = documents or {}
    context = {}
    for p, row in documents.items():
        meta = row.get('value') if isinstance(row, dict) and 'value' in row else row
        if isinstance(meta, dict):
            context[p] = meta
    context[path] = metadata
    base_ids = {m.get('contract_id') for p, m in context.items()
                if not is_amendment(m, p) and m.get('contract_id')}
    ids = {}
    for p, meta in context.items():
        ident = meta.get('amendment_id') or meta.get('contract_id')
        if ident:
            ids.setdefault(ident, []).append(p)
    cache = {}

    def normal(p, chain=()):
        if p in cache:
            return deepcopy(cache[p])
        if p in chain:
            raise MetadataError(f'{p}: cyclic amendment chain: {chain}')
        meta = context[p]
        amendment = is_amendment(meta, p)
        own = meta.get('amendment_id') or meta.get('contract_id')
        if own is not None and (not isinstance(own, str) or not own.strip()):
            raise MetadataError(f'{p}: invalid document identity')
        aliases = {k: deepcopy(meta[k]) for k in ('contract_id', 'amends', 'base_contract') if k in meta}
        result = {'document_id': own, 'base_contract_id': None, 'applies_to': [],
                  'extends_amendment': None, 'aliases': aliases, 'status': meta.get('status')}
        if not amendment:
            cache[p] = result
            return deepcopy(result)
        if not own:
            raise MetadataError(f'{p}: amendment has no document identity')
        if own in base_ids:
            raise MetadataError(f'{p}: amendment ID collides with base ID {own}')
        other_amendments = [q for q in ids.get(own, []) if is_amendment(context[q], q)]
        if len(other_amendments) > 1:
            raise MetadataError(f'{p}: ambiguous document identity {own}: {other_amendments}')
        applies = _list(meta.get('applies_to'), 'applies_to', p)
        old_amends = _list(meta.get('amends'), 'amends', p)
        extends = meta.get('extends_amendment')
        if extends is not None and (not isinstance(extends, str) or not extends):
            raise MetadataError(f'{p}: invalid extends_amendment')

        def owners(ident):
            if ident in base_ids:
                return [ident]
            matches = ids.get(ident, [])
            amendments = [q for q in matches if is_amendment(context[q], q)]
            if len(amendments) == 1:
                return normal(amendments[0], (*chain, p))['applies_to']
            if len(amendments) > 1:
                raise MetadataError(f'{p}: ambiguous relationship target {ident}')
            # Context-free use is valid for direct declarations only. Corpus readers
            # always supply context so unknown targets fail instead of being guessed.
            if not documents and ident in applies:
                return [ident]
            raise MetadataError(f'{p}: unresolved relationship target {ident}')

        primary = meta.get('base_contract_id')
        if primary is not None and (not isinstance(primary, str) or not primary):
            raise MetadataError(f'{p}: invalid base_contract_id')
        path_alias = meta.get('base_contract')
        path_owner = None
        if path_alias is not None:
            if not isinstance(path_alias, str) or path_alias not in context:
                raise MetadataError(f'{p}: unresolved base_contract alias {path_alias}')
            target = context[path_alias]
            if is_amendment(target, path_alias):
                raise MetadataError(f'{p}: base_contract alias points to an amendment')
            path_owner = target.get('contract_id')
            if primary and primary != path_owner:
                raise MetadataError(f'{p}: base_contract_id disagrees with base_contract alias')
            primary = primary or path_owner
        legacy_id = meta.get('contract_id')
        if meta.get('amendment_id') and legacy_id and legacy_id != own:
            if primary and primary != legacy_id:
                raise MetadataError(f'{p}: document/base identity disagrees with contract_id alias')
            primary = primary or legacy_id
        amendment_targets = [ident for ident in old_amends
                             if any(is_amendment(context[q], q) for q in ids.get(ident, []))]
        if len(amendment_targets) > 1:
            raise MetadataError(f'{p}: ambiguous amendment extension {amendment_targets}')
        if extends and amendment_targets and amendment_targets != [extends]:
            raise MetadataError(f'{p}: extends_amendment disagrees with amends alias')
        extends = extends or (amendment_targets[0] if amendment_targets else None)
        roots = []
        for ident in [*old_amends, *([extends] if extends else [])]:
            roots.extend(owners(ident))
        roots = list(dict.fromkeys(roots))
        if not primary:
            candidates = list(dict.fromkeys([*applies, *roots]))
            # These two primary-owner decisions are explicitly authorized by D2.
            if p == 'specs/components/header-app-shell.spacing.amendment.v1.0.0.md':
                primary = 'HEADER-001'
            elif p == 'specs/foundations/caution.amendment.v1.0.0.md':
                primary = 'FOUNDATIONS-BLUEHEART-VARIABLES-001'
            elif len(roots) == 1:
                primary = roots[0]
            elif len(candidates) == 1:
                primary = candidates[0]
            else:
                raise MetadataError(f'{p}: ambiguous primary base {candidates}')
        if documents and primary not in base_ids:
            raise MetadataError(f'{p}: unknown or non-base primary contract {primary}')
        if meta.get('base_contract_id') and 'applies_to' in meta:
            if primary not in applies or not set(roots) <= set(applies):
                raise MetadataError(f'{p}: applies_to disagrees with base/amends aliases')
        scope = list(dict.fromkeys([*applies, primary, *roots]))
        if documents and any(ident not in base_ids for ident in scope):
            raise MetadataError(f'{p}: applies_to contains a non-base ID')
        result.update(base_contract_id=primary, applies_to=scope, extends_amendment=extends)
        cache[p] = result
        return deepcopy(result)

    return normal(path)
