"""Project web recipes from the same data used by the Figma reconstruction."""
import json
from itertools import product
from tokens import ROOT


def build_recipes():
    result = {}
    loader_data = json.loads((ROOT / 'specs/data/loader.v1.0.0.json').read_text())
    loader_ids = {variant['name']: variant['id'] for variant in loader_data['sets'][-1]['variants']}
    for slug in ('buttons', 'loader'):
        data = json.loads((ROOT / 'specs/data/buttons.v1.0.0.json').read_text()) if slug == 'buttons' else loader_data
        def css(fields):
            return {key: data['tokens'][identity]['css'] for key, identity in fields.items()}
        if slug == 'buttons':
            rows = {}
            for group in data['sets']:
                for variant in group['variants']:
                    key = f'{group["kind"]}/{variant["size"]}/{variant["state"]}'
                    parts = {p['name']: p for p in variant['children']}
                    label = parts['Label']
                    icons = [parts[n] for n in ('Left icon', 'Right icon') if n in parts]
                    focus = parts.get('Focus ring')
                    loader = parts.get('Loader')
                    rows[key] = {'root': css(variant['b']), 'label': css(label['b']),
                                 'icons': [{'size': css(icon['b'])['width'], 'color': css(icon['vector'])['fills']} for icon in icons],
                                 'focus': css(focus['b']) if focus else None,
                                 'loader': loader['main'] if loader else None,
                                 'underline': label['font'][4] == 'UNDERLINE'}
            inverse = json.loads((ROOT / 'specs/data/button.text-inverse.v1.0.0.json').read_text())
            inverse_keys = set()
            for row in inverse['variants']:
                key = f'text/{row["size"]}/{row["state"]}'
                assert key not in inverse_keys, f'Variante Button Text Inverse duplicada: {key}'
                inverse_keys.add(key)
                base = rows[key]
                paints = {role: '--' + name.replace('/', '-') if name else None
                          for role, name in row['paints'].items()}
                root = {field: value for field, value in base['root'].items() if field not in ('fills', 'strokes')}
                if paints['background']:
                    root['fills'] = paints['background']
                assert bool(base['focus']) == bool(paints['focus']), f'Anatomía de foco distinta: {key}'
                assert bool(base['loader']) == bool(row['loader']), f'Anatomía de carga distinta: {key}'
                assert bool(base['icons']) == bool(paints['icon']), f'Anatomía de icono distinta: {key}'
                rows[key + '/inverse'] = {**base, 'root': root,
                    'label': {**base['label'], 'fills': paints['label']},
                    'icons': [{**icon, 'color': paints['icon']} for icon in base['icons']],
                    'focus': {**base['focus'], 'strokes': paints['focus']} if base['focus'] else None,
                    'loader': loader_ids[row['loader']['variant']] if row['loader'] else None}
            assert inverse_keys == {f'text/{size}/{state}' for size, state in product(
                ('large', 'medium', 'small'), ('default', 'hover', 'pressed', 'focus', 'loading', 'disabled'))}
        else:
            rows = {}
            for v in data['sets'][-1]['variants']:
                size, color = [f.split('=')[1] for f in v['name'].split(', ')]
                track, arc = v['children']
                assert track['name'] == 'Track' and arc['name'] == 'Arc'
                rows[f'{size}/{color}'] = {'id': v['id'], 'diameter': css(v['b'])['width'],
                                            'weight': css(arc['b'])['strokeWeight'],
                                            'track': css(track['b'])['strokes'], 'arc': css(arc['b'])['strokes'],
                                            'trackOpacity': round(track['opacity'], 4)}
        result[f'src/generated/{slug}-recipes.json'] = json.dumps(rows, indent=2, ensure_ascii=False) + '\n'
    return result
