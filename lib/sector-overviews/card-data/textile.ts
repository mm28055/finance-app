import { ProfileCharts, ValuationInput } from '../types';

// Generated from filed figures (Screener) and the India wholesale price index. Do not edit by hand.
export const textileCharts: Record<string, ProfileCharts> = {
    "Arvind": {
        "costSplit": {
            "year": "FY26",
            "parts": [
                {
                    "label": "Materials",
                    "share": 48
                },
                {
                    "label": "Staff",
                    "share": 13
                },
                {
                    "label": "Other costs",
                    "share": 27
                },
                {
                    "label": "Operating profit",
                    "share": 11
                }
            ],
            "note": "Filed expense split (Screener). Materials include changes in stock."
        },
        "marginVsInput": {
            "input": "Raw cotton price",
            "periods": [
                "Q2 FY24",
                "Q3 FY24",
                "Q4 FY24",
                "Q1 FY25",
                "Q2 FY25",
                "Q3 FY25",
                "Q4 FY25",
                "Q1 FY26",
                "Q2 FY26",
                "Q3 FY26",
                "Q4 FY26",
                "Q1 FY27",
                "Q2 FY27"
            ],
            "margin": [
                10.7,
                11.4,
                11.7,
                8.2,
                10.1,
                11.3,
                11.0,
                8.8,
                10.4,
                11.5,
                12.0,
                9.6,
                10.6
            ],
            "index": [
                100,
                98,
                96,
                96,
                99,
                97,
                96,
                96,
                98,
                95,
                99,
                108,
                null
            ],
            "note": "Margin: filed results. Price: India wholesale price index for the item (Office of Economic Adviser), quarterly average."
        },
        "profitVsCash": {
            "years": [
                "FY22",
                "FY23",
                "FY24",
                "FY25",
                "FY26"
            ],
            "ebitda": [
                830.0,
                828.0,
                879.0,
                895.0,
                1062.0
            ],
            "ocf": [
                595.0,
                666.0,
                696.0,
                763.0,
                867.0
            ],
            "fcf": [
                409.0,
                462.0,
                418.0,
                228.0,
                344.0
            ]
        },
        "stats": [
            {
                "label": "P/E",
                "value": "29.6x"
            },
            {
                "label": "EV/EBITDA",
                "value": "13.4x",
                "note": "Market value plus net debt, ÷ operating profit over the last year."
            },
            {
                "label": "Net debt",
                "value": "₹1,497cr",
                "note": "Borrowings including leases, minus cash, latest year end."
            },
            {
                "label": "Cash conversion, 5 yrs",
                "value": "80%",
                "note": "Operating cash ÷ operating profit over five years; 70–80% is healthy."
            },
            {
                "label": "Operating margin FY26",
                "value": "11%"
            }
        ],
        "statsAsOf": "23 Sep 2026"
    },
    "Kitex Garments": {
        "costSplit": {
            "year": "FY26",
            "parts": [
                {
                    "label": "Materials",
                    "share": 50
                },
                {
                    "label": "Staff",
                    "share": 22
                },
                {
                    "label": "Other costs",
                    "share": 23
                },
                {
                    "label": "Operating profit",
                    "share": 5
                }
            ],
            "note": "Filed expense split (Screener). Materials include changes in stock."
        },
        "marginVsInput": {
            "input": "Cotton yarn price",
            "periods": [
                "Q2 FY24",
                "Q3 FY24",
                "Q4 FY24",
                "Q1 FY25",
                "Q2 FY25",
                "Q3 FY25",
                "Q4 FY25",
                "Q1 FY26",
                "Q2 FY26",
                "Q3 FY26",
                "Q4 FY26",
                "Q1 FY27",
                "Q2 FY27"
            ],
            "margin": [
                14.2,
                20.1,
                20.2,
                21.1,
                25.5,
                19.6,
                17.0,
                17.3,
                -13.1,
                4.4,
                1.2,
                6.3,
                22.2
            ],
            "index": [
                100,
                100,
                99,
                102,
                101,
                100,
                100,
                99,
                99,
                98,
                100,
                109,
                null
            ],
            "note": "Margin: filed results. Price: India wholesale price index for the item (Office of Economic Adviser), quarterly average."
        },
        "profitVsCash": {
            "years": [
                "FY22",
                "FY23",
                "FY24",
                "FY25",
                "FY26"
            ],
            "ebitda": [
                171.0,
                61.0,
                101.0,
                202.0,
                30.0
            ],
            "ocf": [
                -10.0,
                295.0,
                -38.0,
                54.0,
                346.0
            ],
            "fcf": [
                -37.0,
                -121.0,
                -655.0,
                -451.0,
                18.0
            ]
        },
        "stats": [
            {
                "label": "P/E",
                "value": "Loss-making"
            },
            {
                "label": "EV/EBITDA",
                "value": "67.6x",
                "note": "Market value plus net debt, ÷ operating profit over the last year."
            },
            {
                "label": "Net debt",
                "value": "₹1,047cr",
                "note": "Borrowings including leases, minus cash, latest year end."
            },
            {
                "label": "Cash conversion, 5 yrs",
                "value": "115%",
                "note": "Operating cash ÷ operating profit over five years; 70–80% is healthy."
            },
            {
                "label": "Operating margin FY26",
                "value": "4%"
            }
        ],
        "statsAsOf": "23 Sep 2026"
    },
    "Vardhman Textiles": {
        "costSplit": {
            "year": "FY26",
            "parts": [
                {
                    "label": "Materials",
                    "share": 55
                },
                {
                    "label": "Staff",
                    "share": 9
                },
                {
                    "label": "Operating profit",
                    "share": 36
                }
            ],
            "note": "Filed expense split (Screener). Materials include changes in stock."
        },
        "marginVsInput": {
            "input": "Raw cotton price",
            "periods": [
                "Q2 FY24",
                "Q3 FY24",
                "Q4 FY24",
                "Q1 FY25",
                "Q2 FY25",
                "Q3 FY25",
                "Q4 FY25",
                "Q1 FY26",
                "Q2 FY26",
                "Q3 FY26",
                "Q4 FY26",
                "Q1 FY27",
                "Q2 FY27"
            ],
            "margin": [
                8.6,
                10.5,
                12.5,
                15.1,
                12.6,
                12.7,
                11.4,
                13.7,
                13.5,
                11.3,
                11.8,
                17.5,
                19.6
            ],
            "index": [
                100,
                98,
                96,
                96,
                99,
                97,
                96,
                96,
                98,
                95,
                99,
                108,
                null
            ],
            "note": "Margin: filed results. Price: India wholesale price index for the item (Office of Economic Adviser), quarterly average."
        },
        "profitVsCash": {
            "years": [
                "FY22",
                "FY23",
                "FY24",
                "FY25",
                "FY26"
            ],
            "ebitda": [
                2274.0,
                1324.0,
                973.0,
                1263.0,
                1239.0
            ],
            "ocf": [
                1445.0,
                1853.0,
                -1055.0,
                1644.0,
                1108.0
            ],
            "fcf": [
                926.0,
                1231.0,
                -1339.0,
                611.0,
                -630.0
            ]
        },
        "stats": [
            {
                "label": "P/E",
                "value": "15.0x"
            },
            {
                "label": "EV/EBITDA",
                "value": "9.4x",
                "note": "Market value plus net debt, ÷ operating profit over the last year."
            },
            {
                "label": "Net debt",
                "value": "₹56cr net cash",
                "note": "Borrowings including leases, minus cash and mutual-fund investments, latest year end."
            },
            {
                "label": "Cash conversion, 5 yrs",
                "value": "71%",
                "note": "Operating cash ÷ operating profit over five years; 70–80% is healthy."
            },
            {
                "label": "Operating margin FY26",
                "value": "13%"
            }
        ],
        "statsAsOf": "23 Sep 2026"
    }
};

// Fixed valuation inputs as of the note date; market value and P/E are live on the page.
export const textileValuationInputs: Record<string, ValuationInput> = {
    "Arvind": {
        "netDebt": 1497,
        "ttmEbitda": 1129.0,
        "mcapAtWriting": 13683.0,
        "peAtWriting": 29.6
    },
    "Kitex Garments": {
        "netDebt": 1047,
        "ttmEbitda": 65.0,
        "mcapAtWriting": 3348.0,
        "peAtWriting": null,
        "lossMaking": true
    },
    "Vardhman Textiles": {
        "netDebt": -56,
        "ttmEbitda": 1613.0,
        "mcapAtWriting": 15239.0,
        "peAtWriting": 15.0
    }
};
