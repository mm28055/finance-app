import { ProfileCharts, ValuationInput } from '../types';

// Generated from filed figures (Screener) and the India wholesale price index. Do not edit by hand.
export const aerospaceCharts: Record<string, ProfileCharts> = {
    "Sansera Engineering": {
        "costSplit": {
            "year": "FY26",
            "parts": [
                {
                    "label": "Materials",
                    "share": 42
                },
                {
                    "label": "Power and factory costs",
                    "share": 18
                },
                {
                    "label": "Staff",
                    "share": 14
                },
                {
                    "label": "Other costs",
                    "share": 8
                },
                {
                    "label": "Operating profit",
                    "share": 18
                }
            ],
            "note": "Filed expense split (Screener). Materials include changes in stock."
        },
        "marginVsInput": {
            "input": "Steel forgings price",
            "periods": [
                "Q1 FY24",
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
                "Q1 FY27"
            ],
            "margin": [
                17.3,
                17.0,
                17.0,
                17.0,
                17.1,
                17.4,
                17.4,
                16.2,
                17.1,
                17.2,
                17.8,
                19.3,
                19.2
            ],
            "index": [
                100,
                94,
                94,
                90,
                96,
                90,
                89,
                90,
                92,
                86,
                84,
                92,
                94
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
                336.0,
                380.0,
                482.0,
                528.0,
                645.0
            ],
            "ocf": [
                213.0,
                256.0,
                374.0,
                377.0,
                387.0
            ],
            "fcf": [
                -55.0,
                13.0,
                35.0,
                -219.0,
                -123.0
            ]
        },
        "stats": [
            {
                "label": "P/E",
                "value": "77.9x"
            },
            {
                "label": "EV/EBITDA",
                "value": "42.2x",
                "note": "Market value plus net debt, ÷ operating profit over the last year."
            },
            {
                "label": "Net debt",
                "value": "₹194cr",
                "note": "Borrowings including leases, minus cash, latest year end."
            },
            {
                "label": "Cash conversion, 5 yrs",
                "value": "68%",
                "note": "Operating cash ÷ operating profit over five years; 70–80% is healthy."
            },
            {
                "label": "Operating margin FY26",
                "value": "18%"
            }
        ],
        "statsAsOf": "23 Sep 2026",
        "workingCapital": {
            "fromYear": "FY22",
            "toYear": "FY26",
            "debtorDays": [
                75,
                65
            ],
            "inventoryDays": [
                117,
                169
            ],
            "payableDays": [
                112,
                136
            ],
            "cycleDays": [
                80,
                98
            ],
            "absorbed5y": -454,
            "receivables5y": -296,
            "inventory5y": -422,
            "payables5y": 310
        }
    },
    "Raymond": {
        "costSplit": {
            "year": "FY26",
            "parts": [
                {
                    "label": "Materials",
                    "share": 34
                },
                {
                    "label": "Power and factory costs",
                    "share": 24
                },
                {
                    "label": "Staff",
                    "share": 19
                },
                {
                    "label": "Other costs",
                    "share": 13
                },
                {
                    "label": "Operating profit",
                    "share": 10
                }
            ],
            "note": "Filed expense split (Screener). Materials include changes in stock."
        },
        "marginVsInput": {
            "input": "Steel forgings price",
            "periods": [
                "Q1 FY24",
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
                "Q1 FY27"
            ],
            "margin": [
                8.9,
                9.4,
                8.4,
                3.8,
                7.1,
                5.3,
                6.7,
                7.9,
                10.3,
                8.1,
                10.8,
                12.3,
                12.7
            ],
            "index": [
                100,
                94,
                94,
                90,
                96,
                90,
                89,
                90,
                92,
                86,
                84,
                92,
                94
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
                705.0,
                1199.0,
                16.0,
                132.0,
                232.0
            ],
            "ocf": [
                677.0,
                804.0,
                533.0,
                233.0,
                42.0
            ],
            "fcf": [
                617.0,
                688.0,
                325.0,
                75.0,
                -72.0
            ]
        },
        "stats": [
            {
                "label": "P/E",
                "value": "44.2x"
            },
            {
                "label": "EV/EBITDA",
                "value": "32.7x",
                "note": "Market value plus net debt, ÷ operating profit over the last year."
            },
            {
                "label": "Net debt",
                "value": "₹873cr",
                "note": "Borrowings including leases, minus cash, latest year end."
            },
            {
                "label": "Cash conversion, 5 yrs",
                "value": "100%",
                "note": "Operating cash ÷ operating profit over five years; 70–80% is healthy."
            },
            {
                "label": "Operating margin FY26",
                "value": "10%"
            }
        ],
        "statsAsOf": "23 Sep 2026",
        "workingCapital": {
            "fromYear": "FY22",
            "toYear": "FY26",
            "debtorDays": [
                52,
                86
            ],
            "inventoryDays": [
                328,
                237
            ],
            "payableDays": [
                279,
                168
            ],
            "cycleDays": [
                100,
                155
            ],
            "absorbed5y": -1493,
            "receivables5y": -1855,
            "inventory5y": -1842,
            "payables5y": 2144
        }
    },
    "Unimech Aerospace": {
        "costSplit": {
            "year": "FY26",
            "parts": [
                {
                    "label": "Materials",
                    "share": 24
                },
                {
                    "label": "Power and factory costs",
                    "share": 16
                },
                {
                    "label": "Staff",
                    "share": 22
                },
                {
                    "label": "Other costs",
                    "share": 5
                },
                {
                    "label": "Operating profit",
                    "share": 32
                }
            ],
            "note": "Filed expense split (Screener). Materials include changes in stock."
        },
        "marginVsInput": {
            "input": "Alloy and stainless steel bars price",
            "periods": [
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
                "Q1 FY27"
            ],
            "margin": [
                44.6,
                41.9,
                44.1,
                37.7,
                29.6,
                41.2,
                31.7,
                30.6,
                5.9,
                42.7,
                36.1
            ],
            "index": [
                100,
                96,
                98,
                96,
                94,
                94,
                95,
                92,
                92,
                95,
                102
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
                8.0,
                35.0,
                79.0,
                92.0,
                76.0
            ],
            "ocf": [
                2.0,
                1.0,
                47.0,
                81.0,
                61.0
            ],
            "fcf": [
                -1.0,
                -4.0,
                11.0,
                -51.0,
                25.0
            ]
        },
        "stats": [
            {
                "label": "P/E",
                "value": "123.0x"
            },
            {
                "label": "EV/EBITDA",
                "value": "88.2x",
                "note": "Market value plus net debt, ÷ operating profit over the last year."
            },
            {
                "label": "Net debt",
                "value": "₹26cr net cash",
                "note": "₹476cr of net cash at March 2026 (Screener), less about ₹450cr paid for Hobel Bellows in April 2026."
            },
            {
                "label": "Cash conversion, 5 yrs",
                "value": "66%",
                "note": "Operating cash ÷ operating profit over five years; 70–80% is healthy."
            },
            {
                "label": "Operating margin FY26",
                "value": "32%"
            }
        ],
        "statsAsOf": "23 Sep 2026",
        "workingCapital": {
            "fromYear": "FY22",
            "toYear": "FY26",
            "debtorDays": [
                76,
                98
            ],
            "inventoryDays": [
                242,
                156
            ],
            "payableDays": [
                211,
                117
            ],
            "cycleDays": [
                106,
                137
            ],
            "absorbed5y": -54,
            "receivables5y": -52,
            "inventory5y": -23,
            "payables5y": 10
        }
    },
    "Aequs": {
        "costSplit": {
            "year": "FY26",
            "parts": [
                {
                    "label": "Materials",
                    "share": 40
                },
                {
                    "label": "Power and factory costs",
                    "share": 28
                },
                {
                    "label": "Staff",
                    "share": 17
                },
                {
                    "label": "Other costs",
                    "share": 7
                },
                {
                    "label": "Operating profit",
                    "share": 8
                }
            ],
            "note": "Filed expense split (Screener). Materials include changes in stock."
        },
        "marginVsInput": {
            "input": "Aluminium price",
            "periods": [
                "Q3 FY25",
                "Q4 FY25",
                "Q1 FY26",
                "Q2 FY26",
                "Q3 FY26",
                "Q4 FY26",
                "Q1 FY27"
            ],
            "margin": [
                3.2,
                10.0,
                10.5,
                10.3,
                8.9,
                1.1,
                3.8
            ],
            "index": [
                100,
                103,
                100,
                104,
                110,
                120,
                140
            ],
            "note": "Margin: filed results. Price: India wholesale price index for the item (Office of Economic Adviser), quarterly average."
        },
        "profitVsCash": {
            "years": [
                "FY23",
                "FY24",
                "FY25",
                "FY26"
            ],
            "ebitda": [
                40.0,
                129.0,
                79.0,
                92.0
            ],
            "ocf": [
                10.0,
                -19.0,
                26.0,
                -99.0
            ],
            "fcf": [
                -76.0,
                -201.0,
                -239.0,
                -442.0
            ]
        },
        "stats": [
            {
                "label": "P/E",
                "value": "Loss-making"
            },
            {
                "label": "EV/EBITDA",
                "value": "220.3x",
                "note": "Market value plus net debt, ÷ operating profit over the last year."
            },
            {
                "label": "Net debt",
                "value": "₹344cr",
                "note": "Borrowings including leases, minus cash, latest year end."
            },
            {
                "label": "Cash conversion, 5 yrs",
                "value": "n/m",
                "note": "Operating cash ÷ operating profit over five years; 70–80% is healthy."
            },
            {
                "label": "Operating margin FY26",
                "value": "7%"
            }
        ],
        "statsAsOf": "23 Sep 2026",
        "workingCapital": {
            "fromYear": "FY23",
            "toYear": "FY26",
            "debtorDays": [
                48,
                78
            ],
            "inventoryDays": [
                313,
                450
            ],
            "payableDays": [
                215,
                238
            ],
            "cycleDays": [
                146,
                290
            ],
            "absorbed5y": -420,
            "receivables5y": -153,
            "inventory5y": -365,
            "payables5y": 147
        }
    },
    "Rossell Techsys": {
        "costSplit": {
            "year": "FY26",
            "parts": [
                {
                    "label": "Materials",
                    "share": 62
                },
                {
                    "label": "Power and factory costs",
                    "share": 3
                },
                {
                    "label": "Staff",
                    "share": 17
                },
                {
                    "label": "Other costs",
                    "share": 5
                },
                {
                    "label": "Operating profit",
                    "share": 13
                }
            ],
            "note": "Filed expense split (Screener). Materials include changes in stock."
        },
        "marginVsInput": {
            "input": "Copper price",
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
                "Q1 FY27"
            ],
            "margin": [
                19.5,
                12.3,
                11.7,
                -2.4,
                11.5,
                19.0,
                17.6,
                12.6,
                12.5,
                13.3,
                11.3,
                14.4
            ],
            "index": [
                100,
                98,
                100,
                112,
                110,
                109,
                112,
                117,
                120,
                127,
                143,
                152
            ],
            "note": "Margin: filed results. Price: India wholesale price index for the item (Office of Economic Adviser), quarterly average."
        },
        "profitVsCash": {
            "years": [
                "FY24",
                "FY25",
                "FY26"
            ],
            "ebitda": [
                32.0,
                36.0,
                63.0
            ],
            "ocf": [
                1.0,
                -41.0,
                -83.0
            ],
            "fcf": [
                -5.97,
                -55.34,
                -105.59
            ]
        },
        "stats": [
            {
                "label": "P/E",
                "value": "209.0x"
            },
            {
                "label": "EV/EBITDA",
                "value": "82.9x",
                "note": "Market value plus net debt, ÷ operating profit over the last year."
            },
            {
                "label": "Net debt",
                "value": "₹361cr",
                "note": "Borrowings including leases, minus cash, latest year end."
            },
            {
                "label": "Cash conversion, 5 yrs",
                "value": "n/m",
                "note": "Operating cash ÷ operating profit over five years; 70–80% is healthy."
            },
            {
                "label": "Operating margin FY26",
                "value": "13%"
            }
        ],
        "statsAsOf": "23 Sep 2026",
        "workingCapital": {
            "fromYear": "FY24",
            "toYear": "FY26",
            "debtorDays": [
                103,
                88
            ],
            "inventoryDays": [
                565,
                380
            ],
            "payableDays": [
                134,
                55
            ],
            "cycleDays": [
                533,
                412
            ],
            "absorbed5y": -241,
            "receivables5y": -70,
            "inventory5y": -174,
            "payables5y": 20
        }
    },
    "MTAR Technologies": {
        "costSplit": {
            "year": "FY26",
            "parts": [
                {
                    "label": "Materials",
                    "share": 52
                },
                {
                    "label": "Power and factory costs",
                    "share": 8
                },
                {
                    "label": "Staff",
                    "share": 17
                },
                {
                    "label": "Other costs",
                    "share": 3
                },
                {
                    "label": "Operating profit",
                    "share": 20
                }
            ],
            "note": "Filed expense split (Screener). Materials include changes in stock."
        },
        "marginVsInput": {
            "input": "Alloy and stainless steel bars price",
            "periods": [
                "Q1 FY24",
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
                "Q1 FY27"
            ],
            "margin": [
                22.9,
                21.6,
                20.3,
                12.6,
                13.3,
                19.5,
                19.0,
                18.6,
                17.8,
                12.5,
                23.0,
                20.3,
                23.5
            ],
            "index": [
                100,
                97,
                97,
                94,
                96,
                94,
                91,
                91,
                92,
                89,
                90,
                93,
                99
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
                94.0,
                154.0,
                113.0,
                121.0,
                171.0
            ],
            "ocf": [
                -30.0,
                7.0,
                57.0,
                101.0,
                197.0
            ],
            "fcf": [
                -121.0,
                -101.0,
                -37.0,
                1.0,
                63.0
            ]
        },
        "stats": [
            {
                "label": "P/E",
                "value": "164.0x"
            },
            {
                "label": "EV/EBITDA",
                "value": "99.7x",
                "note": "Market value plus net debt, ÷ operating profit over the last year."
            },
            {
                "label": "Net debt",
                "value": "₹356cr",
                "note": "Borrowings including leases, minus cash, latest year end."
            },
            {
                "label": "Cash conversion, 5 yrs",
                "value": "51%",
                "note": "Operating cash ÷ operating profit over five years; 70–80% is healthy."
            },
            {
                "label": "Operating margin FY26",
                "value": "20%"
            }
        ],
        "statsAsOf": "23 Sep 2026",
        "workingCapital": {
            "fromYear": "FY22",
            "toYear": "FY26",
            "debtorDays": [
                154,
                140
            ],
            "inventoryDays": [
                535,
                399
            ],
            "payableDays": [
                179,
                119
            ],
            "cycleDays": [
                510,
                419
            ],
            "absorbed5y": -241,
            "receivables5y": -247,
            "inventory5y": -397,
            "payables5y": 113
        }
    },
    "Azad Engineering": {
        "costSplit": {
            "year": "FY26",
            "parts": [
                {
                    "label": "Materials",
                    "share": 10
                },
                {
                    "label": "Staff",
                    "share": 22
                },
                {
                    "label": "Other costs",
                    "share": 31
                },
                {
                    "label": "Operating profit",
                    "share": 37
                }
            ],
            "note": "Filed expense split (Screener). Materials include changes in stock."
        },
        "marginVsInput": {
            "input": "Alloy and stainless steel bars price",
            "periods": [
                "Q1 FY24",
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
                "Q1 FY27"
            ],
            "margin": [
                34.2,
                31.3,
                37.1,
                33.3,
                33.7,
                35.7,
                35.8,
                36.2,
                35.8,
                36.3,
                39.0,
                37.7,
                37.0
            ],
            "index": [
                100,
                97,
                97,
                94,
                96,
                94,
                91,
                91,
                92,
                89,
                90,
                93,
                99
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
                62.0,
                72.0,
                117.0,
                161.0,
                225.0
            ],
            "ocf": [
                21.0,
                -10.0,
                -7.0,
                54.0,
                -119.0
            ],
            "fcf": [
                -96.0,
                -96.0,
                -82.0,
                -239.0,
                -691.0
            ]
        },
        "stats": [
            {
                "label": "P/E",
                "value": "127.0x"
            },
            {
                "label": "EV/EBITDA",
                "value": "74.9x",
                "note": "Market value plus net debt, ÷ operating profit over the last year."
            },
            {
                "label": "Net debt",
                "value": "₹289cr",
                "note": "Borrowings including leases, minus cash, latest year end."
            },
            {
                "label": "Cash conversion, 5 yrs",
                "value": "-10%",
                "note": "Operating cash ÷ operating profit over five years; 70–80% is healthy."
            },
            {
                "label": "Operating margin FY26",
                "value": "37%"
            }
        ],
        "statsAsOf": "23 Sep 2026",
        "workingCapital": {
            "fromYear": "FY22",
            "toYear": "FY26",
            "debtorDays": [
                140,
                189
            ],
            "inventoryDays": [
                null,
                null
            ],
            "payableDays": [
                748,
                536
            ],
            "cycleDays": [
                null,
                null
            ],
            "absorbed5y": -670,
            "receivables5y": -249,
            "inventory5y": -297,
            "payables5y": 49
        }
    },
    "Sigma Advanced Systems": {
        "stats": [
            {
                "label": "P/E",
                "value": "86.8x"
            },
            {
                "label": "EV/EBITDA",
                "value": "85.2x",
                "note": "Market value plus net debt (about nil), ÷ operating profit over the last four quarters (₹209cr)."
            },
            {
                "label": "Net debt",
                "value": "About nil",
                "note": "September 2026, my reading of the scanned results: borrowings of roughly ₹430cr (₹332cr at March plus ₹102cr raised in H1) against about ₹440cr of cash, deposits and liquid funds after the ₹460cr share issue. Screener's March 2026 figure was ₹308cr."
            },
            {
                "label": "Operating cash, H1 FY27",
                "value": "−₹213cr",
                "note": "Company cash-flow statement; −₹210cr in FY26 (Screener). Receivables and stock built up as revenue grew."
            },
            {
                "label": "Operating margin Q2 FY27",
                "value": "21%",
                "note": "Screener; the company's 'operational EBITDA' margin is 19.7%. FY26 was 10%."
            }
        ],
        "statsAsOf": "10 Nov 2026",
        "costSplit": {
            "year": "FY26",
            "parts": [
                {
                    "label": "Materials",
                    "share": 38
                },
                {
                    "label": "Staff",
                    "share": 29
                },
                {
                    "label": "Other costs",
                    "share": 23
                },
                {
                    "label": "Operating profit",
                    "share": 10
                }
            ],
            "note": "Filed expense split (Screener). Materials include changes in stock. FY26 includes only five months of Nasmyth."
        },
        "marginVsInput": {
            "input": "Alloy and stainless steel bars price",
            "periods": [
                "Q3 FY26",
                "Q4 FY26",
                "Q1 FY27",
                "Q2 FY27"
            ],
            "margin": [
                4.8,
                17.0,
                16.3,
                20.6
            ],
            "index": [
                100,
                103,
                110,
                null
            ],
            "note": "Margin: filed results. Price: India wholesale price index for the item (Office of Economic Adviser), quarterly average. Starts when the UK aerospace business (Nasmyth) was first consolidated."
        },
        "profitVsCash": {
            "years": [
                "FY24",
                "FY25",
                "FY26",
                "H1 FY27"
            ],
            "ebitda": [
                -9.0,
                -24.0,
                51.0,
                147.0
            ],
            "ocf": [
                22.0,
                19.0,
                -210.0,
                -213.0
            ],
            "fcf": [
                11.0,
                2.0,
                -270.0,
                -274.0
            ],
            "note": "Screener for FY24–FY26; H1 FY27 from the company's cash-flow statement (free cash = operating cash less about ₹61cr of fixed-asset purchases). Before FY26 the company was mostly the Megasoft shell."
        },
        "workingCapital": {
            "fromYear": "FY25",
            "toYear": "FY26",
            "debtorDays": [
                201,
                270
            ],
            "inventoryDays": [
                99,
                382
            ],
            "payableDays": [
                99,
                381
            ],
            "cycleDays": [
                201,
                271
            ],
            "absorbed5y": -265,
            "receivables5y": -103,
            "inventory5y": -32,
            "payables5y": -18
        }
    },
    "Apsis Aerocom": {
        "stats": [
            {
                "label": "P/E",
                "value": "92.9x"
            },
            {
                "label": "EV/EBITDA",
                "value": "58x",
                "note": "Market value less net cash, ÷ operating profit over the last two half-years (₹11.5cr)."
            },
            {
                "label": "Net cash",
                "value": "₹32cr",
                "note": "About ₹36.5cr of cash (data provider) minus ₹4.5cr of borrowings, March 2026."
            },
            {
                "label": "Operating margin FY26",
                "value": "37.5%"
            },
            {
                "label": "Order book",
                "value": "₹40.5cr",
                "note": "June 2026, about 1.3 times FY26 revenue."
            }
        ],
        "statsAsOf": "21 Oct 2026",
        "costSplit": {
            "year": "FY26",
            "parts": [
                {
                    "label": "Materials",
                    "share": 33
                },
                {
                    "label": "Staff, power and other costs",
                    "share": 29.5
                },
                {
                    "label": "Operating profit",
                    "share": 37.5
                }
            ],
            "note": "Materials from FY26 gross profit (data provider); operating profit from Screener; the rest is the balance."
        },
        "workingCapital": {
            "fromYear": "FY23",
            "toYear": "FY26",
            "debtorDays": [
                63,
                48
            ],
            "inventoryDays": [
                88,
                151
            ],
            "payableDays": [
                234,
                173
            ],
            "cycleDays": [
                -83,
                26
            ],
            "absorbed5y": null,
            "receivables5y": null,
            "inventory5y": null,
            "payables5y": null
        },
        "profitVsCash": {
            "years": [
                "FY23",
                "FY24",
                "FY25",
                "FY26"
            ],
            "ebitda": [
                1.9,
                4.2,
                10.2,
                11.5
            ],
            "ocf": [
                1.3,
                5.8,
                0.05,
                7
            ],
            "fcf": [
                0.8,
                0.9,
                -3.4,
                0.9
            ]
        }
    },
    "Cyient DLM": {
        "costSplit": {
            "year": "FY26",
            "parts": [
                {
                    "label": "Materials",
                    "share": 60
                },
                {
                    "label": "Power and factory costs",
                    "share": 3
                },
                {
                    "label": "Staff",
                    "share": 18
                },
                {
                    "label": "Other costs",
                    "share": 9
                },
                {
                    "label": "Operating profit",
                    "share": 10
                }
            ],
            "note": "Filed expense split (Screener). Materials include changes in stock."
        },
        "marginVsInput": {
            "input": "Circuit boards price",
            "periods": [
                "Q1 FY24",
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
                "Q1 FY27"
            ],
            "margin": [
                9.2,
                8.2,
                9.0,
                10.5,
                7.8,
                8.2,
                6.3,
                13.3,
                9.0,
                10.0,
                9.2,
                11.7,
                10.4
            ],
            "index": [
                100,
                97,
                99,
                94,
                95,
                98,
                97,
                99,
                94,
                99,
                97,
                95,
                98
            ],
            "note": "Margin: filed results. Price: India wholesale price index for the item (Office of Economic Adviser), quarterly average."
        },
        "profitVsCash": {
            "years": [
                "FY23",
                "FY24",
                "FY25",
                "FY26"
            ],
            "ebitda": [
                88.0,
                111.0,
                137.0,
                127.0
            ],
            "ocf": [
                54.0,
                -71.0,
                -62.0,
                54.0
            ],
            "fcf": [
                46.0,
                -105.0,
                -112.0,
                9.0
            ]
        },
        "stats": [
            {
                "label": "P/E",
                "value": "89.9x"
            },
            {
                "label": "EV/EBITDA",
                "value": "52.7x",
                "note": "Market value plus net debt, ÷ operating profit over the last year."
            },
            {
                "label": "Net debt",
                "value": "₹46cr",
                "note": "Borrowings including leases, minus cash, latest year end."
            },
            {
                "label": "Cash conversion, 5 yrs",
                "value": "n/m",
                "note": "Operating cash ÷ operating profit over five years; 70–80% is healthy."
            },
            {
                "label": "Operating margin FY26",
                "value": "10%"
            }
        ],
        "statsAsOf": "23 Sep 2026",
        "workingCapital": {
            "fromYear": "FY23",
            "toYear": "FY26",
            "debtorDays": [
                71,
                89
            ],
            "inventoryDays": [
                240,
                314
            ],
            "payableDays": [
                161,
                133
            ],
            "cycleDays": [
                150,
                270
            ],
            "absorbed5y": -438,
            "receivables5y": -114,
            "inventory5y": -272,
            "payables5y": 41
        }
    },
};

export const aerospaceValuationInputs: Record<string, ValuationInput> = {
    "Sansera Engineering": {
        "netDebt": 194,
        "ttmEbitda": 693.0,
        "mcapAtWriting": 29023.0,
        "peAtWriting": 77.9
    },
    "Raymond": {
        "netDebt": 873,
        "ttmEbitda": 254.0,
        "mcapAtWriting": 7436.0,
        "peAtWriting": 44.2
    },
    "Unimech Aerospace": {
        // Adjusted: about ₹450cr of the March 2026 net cash was paid for Hobel Bellows in April 2026.
        "netDebt": -26,
        "ttmEbitda": 95.0,
        "mcapAtWriting": 8859.0,
        "peAtWriting": 123.0
    },
    "Aequs": {
        "netDebt": 344,
        "ttmEbitda": 76.0,
        "mcapAtWriting": 16398.0,
        "peAtWriting": null
    },
    "Rossell Techsys": {
        "netDebt": 361,
        "ttmEbitda": 71.0,
        "mcapAtWriting": 5525.0,
        "peAtWriting": 209.0
    },
    "MTAR Technologies": {
        "netDebt": 356,
        "ttmEbitda": 228.0,
        "mcapAtWriting": 22378.0,
        "peAtWriting": 164.0
    },
    "Azad Engineering": {
        "netDebt": 289,
        "ttmEbitda": 240.0,
        "mcapAtWriting": 17678.0,
        "peAtWriting": 127.0
    },
    "Sigma Advanced Systems": {
        // Adjusted: Screener's March 2026 net debt was ₹308cr. After the ₹460cr preferential issue (July 2026), September
        // cash, deposits and liquid funds (about ₹440cr) roughly match borrowings (about ₹430cr), from the scanned Q2 results.
        // Trailing profit (P/E base) still includes about ₹89cr of Q4 FY26 other income, so the live P/E flatters it.
        "netDebt": 0,
        "ttmEbitda": 209.0,
        "mcapAtWriting": 17814.0,
        "peAtWriting": 86.8
    },
    "Apsis Aerocom": {
        "netDebt": -32,
        "ttmEbitda": 11.5,
        "mcapAtWriting": 700,
        "peAtWriting": 92.9
    },
    "Cyient DLM": {
        "netDebt": 46,
        "ttmEbitda": 141.0,
        "mcapAtWriting": 7382.0,
        "peAtWriting": 89.9
    },
};
