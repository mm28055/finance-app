// Companies that have no business card yet but belong in one of their sector note's groups,
// for the dashboard's "By business" view. Sector name and group label must match the note's
// exactly; a label the note does not have becomes a new group at the end. When a company's
// card is written, set `segment` on the card and remove it here.
export const PLACEMENTS: Record<string, Record<string, string>> = {
    'Defence': {
        'Garden Reach Shipbuilders': 'Warship builders — naval ships for the Indian Navy',
    },
    'Software': {
        'Tata Elxsi': 'Industrial, aerospace, network and geospatial engineering',
    },
    'Consumer Durables': {
        'Emami': 'Personal and home care brands',
    },
    'Agrochemical & Fertilizers': {
        'PI Industries': 'Crop-protection makers, registration holders and exporters',
        'Crystal Crop Protection': 'Crop-protection brands for Indian farmers',
    },
    'Logistics': {
        'Great Eastern Shipping': 'Shipping — oil and gas tankers, dry-bulk ships and offshore rigs',
    },
    'Oil': {
        'SEAMEC': 'Oilfield and exploration services — rigs, compressors and crews',
    },
    'Vehicles': {
        'Escorts Kubota': 'Farm machinery — tillers and tractors',
        'BEML': 'Construction equipment — cranes and concrete mixers',
    },
    'Hospitals': {
        'Paras Healthcare': 'Regional chains — a few big hospitals in one region',
    },
    'Finance': {
        'Moneyview': 'Non-bank lenders (NBFCs) — borrowed money, riskier borrowers',
    },
    'Industrials': {
        'HD Fire Protect': 'Water, naval and cold-chain equipment',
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
        'SFC Environmental Technologies': 'Water technology — design, equipment and chemicals',
        'Technocraft Ventures': 'Civic contractors and operators — state and city clients',
    },
    'Realty': {
        'Runwal Enterprises': 'Mumbai suburbs and Navi Mumbai, mid-market',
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
