import { Beta } from '../components/beta';

const sizes = ['small', 'medium', 'large', 'compact'] as const;
const surfaces = ['light', 'on-color'] as const;

// example: beta
export function BetaExample() {
  return <div className="my-4 flex flex-col items-start gap-4">
    {surfaces.map(surface => <div key={surface} className="flex items-center gap-4 rounded-lg p-4"
      style={{backgroundColor:surface === 'on-color' ? 'var(--body-color-bg-brand)' : 'var(--body-color-bg-primary)'}}>
      {sizes.map(size => <Beta key={size} size={size} surface={surface}/>)}
    </div>)}
  </div>;
}
