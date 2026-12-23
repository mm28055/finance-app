// Companies that have no business card yet but belong in one of their sector note's groups,
// for the dashboard's "By business" view. Sector name and group label must match the note's
// exactly; a label the note does not have becomes a new group at the end. When a company's
// card is written, set `segment` on the card and remove it here.
export const PLACEMENTS: Record<string, Record<string, string>> = {
    'Defence': {
    },
    'Software': {
    },
    'Consumer Durables': {
    },
    'Agrochemical & Fertilizers': {
    },
    'Logistics': {
    },
    'Oil': {
        'SEAMEC': 'Oilfield and exploration services — rigs, compressors and crews',
    },
    'Vehicles': {
    },
    'Hospitals': {
    },
    'Finance': {
    },
    'Industrials': {
    },
    'Commercial Services': {
        'Elevate Campuses': 'Student housing — campus beds owned or run for colleges',
    },
    'Auto Related': {
        'Hero Motors': 'Engine and powertrain parts',
    },
    'Retail': {
        'SS Retail': 'Electronics and cars',
    },
    'Utilities': {
    },
    'Realty': {
    },
    'Cables': {
        'Orient Cables': 'Optical fibre, fibre cable and telecom networks — sold to telcos, data centres and governments',
        'Lumino Industries': 'Utility cables, conductors and projects — sold by tender',
    },
    'Construction': {
        'LCC Projects': 'Multi-segment contractors for state governments — water, buildings, power lines',
    },
    'Chemicals': {
        'BLS Polymers': 'Adhesives and other specialty chemicals',
    },
};
