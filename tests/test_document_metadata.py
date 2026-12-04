import copy
import sys
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parents[1]/"scripts"))
import unittest
from document_metadata import normalize_document, MetadataError

BASE='specs/components/button.contract.md'
AMEND='specs/components/button.usage.amendment.md'
CTA='specs/components/button.cta.amendment.md'
class MetadataTests(unittest.TestCase):
    def setUp(self):
        self.docs={BASE:{'contract_id':'BUTTON-001','type':'component','status':'APPROVED'},
                   'specs/components/header.contract.md':{'contract_id':'HEADER-001','type':'component','status':'APPROVED'}}
    def norm(self,meta,path=AMEND):
        return normalize_document(meta,path,self.docs)
    def test_current_legacy_types(self):
        for kind in ['component-amendment','amendment','tokens','component','foundation-amendment']:
            with self.subTest(kind=kind):
                meta={'contract_id':'BUTTON-USAGE-001','type':kind,'amends':'BUTTON-001','status':'DELEGATED_FOR_BUILD'}
                n=self.norm(meta)
                self.assertEqual(n['document_id'],'BUTTON-USAGE-001')
                self.assertEqual(n['base_contract_id'],'BUTTON-001')
                self.assertEqual(n['applies_to'],['BUTTON-001'])
                self.assertEqual(n['status'],'DELEGATED_FOR_BUILD')
    def test_legacy_double_identity(self):
        n=self.norm({'contract_id':'BUTTON-001','amendment_id':'BUTTON-USAGE-001','base_contract':BASE,'applies_to':['BUTTON-001']})
        self.assertEqual(n['document_id'],'BUTTON-USAGE-001')
        self.assertEqual(n['aliases']['contract_id'],'BUTTON-001')
    def test_legacy_path_only_relationship(self):
        self.assertEqual(self.norm({'contract_id':'BUTTON-USAGE-001','base_contract':BASE})['base_contract_id'],'BUTTON-001')
    def test_joint_scope_and_alias_subset(self):
        n=self.norm({'contract_id':'BUTTON-USAGE-001','base_contract_id':'BUTTON-001','applies_to':['BUTTON-001','HEADER-001'],'amends':'BUTTON-001'})
        self.assertEqual(n['applies_to'],['BUTTON-001','HEADER-001'])
    def test_chain_to_amendment(self):
        self.docs[CTA]={'contract_id':'BUTTON-CTA-001','amends':'BUTTON-001'}
        n=self.norm({'contract_id':'BUTTON-LAYOUT-001','amends':'BUTTON-CTA-001'})
        self.assertEqual(n['extends_amendment'],'BUTTON-CTA-001')
        self.assertEqual(n['base_contract_id'],'BUTTON-001')
    def test_canonical_chain_with_legacy_alias(self):
        self.docs[CTA]={'contract_id':'BUTTON-CTA-001','amends':'BUTTON-001'}
        n=self.norm({'type':'amendment','amendment_id':'BUTTON-LAYOUT-001','contract_id':'BUTTON-LAYOUT-001','base_contract_id':'BUTTON-001','applies_to':['BUTTON-001'],'extends_amendment':'BUTTON-CTA-001','amends':'BUTTON-CTA-001'})
        self.assertEqual(n['extends_amendment'],'BUTTON-CTA-001')
    def test_superseded_status_preserved(self):
        self.assertEqual(self.norm({'amendment_id':'BUTTON-USAGE-001','base_contract_id':'BUTTON-001','applies_to':['BUTTON-001'],'status':'SUPERSEDED'})['status'],'SUPERSEDED')
    def test_input_not_modified(self):
        meta={'amendment_id':'BUTTON-USAGE-001','base_contract_id':'BUTTON-001','applies_to':['BUTTON-001']};before=copy.deepcopy(meta);docs=copy.deepcopy(self.docs)
        n=self.norm(meta);n['applies_to'].append('HEADER-001')
        self.assertEqual(meta,before);self.assertEqual(self.docs,docs)
    def test_base_is_not_amendment(self):
        self.assertEqual(normalize_document(self.docs[BASE],BASE,self.docs)['document_id'],'BUTTON-001')
    def test_reject_id_collision_with_base(self):
        with self.assertRaisesRegex(MetadataError,'collides'):
            self.norm({'amendment_id':'BUTTON-001','base_contract_id':'BUTTON-001'})
    def test_reject_contract_id_alias_disagreement(self):
        with self.assertRaisesRegex(MetadataError,'contract_id alias'):
            self.norm({'amendment_id':'BUTTON-USAGE-001','contract_id':'HEADER-001','base_contract_id':'BUTTON-001'})
    def test_reject_path_alias_disagreement(self):
        with self.assertRaisesRegex(MetadataError,'base_contract alias'):
            self.norm({'amendment_id':'BUTTON-USAGE-001','base_contract_id':'HEADER-001','base_contract':BASE})
    def test_reject_amends_alias_disagreement(self):
        with self.assertRaisesRegex(MetadataError,'applies_to disagrees'):
            self.norm({'amendment_id':'BUTTON-USAGE-001','base_contract_id':'BUTTON-001','applies_to':['BUTTON-001'],'amends':'HEADER-001'})
    def test_reject_duplicate_document_identity(self):
        self.docs[CTA]={'amendment_id':'BUTTON-USAGE-001','base_contract_id':'BUTTON-001'}
        with self.assertRaisesRegex(MetadataError,'ambiguous document identity'):
            self.norm({'amendment_id':'BUTTON-USAGE-001','base_contract_id':'BUTTON-001'})
    def test_reject_unresolved_relationship(self):
        with self.assertRaisesRegex(MetadataError,'unresolved relationship'):
            self.norm({'contract_id':'BUTTON-USAGE-001','amends':'UNKNOWN-001'})
    def test_reject_ambiguous_primary_owner(self):
        with self.assertRaisesRegex(MetadataError,'ambiguous primary'):
            self.norm({'contract_id':'BUTTON-USAGE-001','applies_to':['BUTTON-001','HEADER-001']})
    def test_reject_extension_alias_disagreement(self):
        self.docs[CTA]={'contract_id':'BUTTON-CTA-001','amends':'BUTTON-001'}
        with self.assertRaisesRegex(MetadataError,'extends_amendment disagrees'):
            self.norm({'contract_id':'BUTTON-USAGE-001','amends':'BUTTON-CTA-001','extends_amendment':'OTHER-001'})
    def test_reject_cyclic_chain(self):
        self.docs[CTA]={'contract_id':'BUTTON-CTA-001','amends':'BUTTON-USAGE-001'}
        with self.assertRaisesRegex(MetadataError,'cyclic amendment chain'):
            self.norm({'contract_id':'BUTTON-USAGE-001','amends':'BUTTON-CTA-001'})
if __name__=='__main__':unittest.main()
