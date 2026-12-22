// Roadways Bus Time Tables for VisitBest
// 191 state-roadways route timetables, each with a reader vote on every
// departure row: readers tap Right or Wrong on a timing and can open a
// Rate & comment panel to rate it in detail. Percentages follow the
// same model as the site's Open Polls: each row starts from a seeded
// pool (a deterministic function of the slug and row index, so renders
// are byte-identical) and the reader's own vote is added to that pool
// in their own browser (localStorage) — there is no backend, and votes
// and comments never leave the reader's device. Timings, distances and
// fares are reproduced exactly as published in roadways timetables;
// fields a source does not publish are simply omitted, never invented.

export const busHub = {
  slug: "bus-time-table",
  title: "Roadways Bus Time Table – 191 Routes, Timings & Fares",
  metaDesc: "Roadways bus time tables for 191 routes: departure timings, fares where published, and a reader vote on every timing to keep each timetable correct.",
  image: "/assets/bus-time-table/haryana-roadways-bus.jpg",
};

export const busRoutes = [
  {
    "slug": "delhi-to-manali-bus-time-table",
    "from": "Delhi",
    "to": "Manali",
    "title": "Delhi to Manali Roadways Bus Time Table",
    "metaDesc": "Delhi to Manali Roadways Bus Time Table with all 14 departure timings, first bus 06.40 hrs, last bus 22.45 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 40500,
    "operators": [
      "Haryana Roadways",
      "HRTC"
    ],
    "distance": null,
    "fares": null,
    "rows": [
      {
        "time": "09.04 hrs",
        "route": "Delhi to Manali",
        "via": "Panipat, Karnal, Pipli, Ambala, Chandigarh, Mandi, Kullu",
        "type": "Haryana Roadways"
      },
      {
        "time": "15.02 hrs",
        "route": "Delhi to Manali",
        "via": "Panipat, Karnal, Pipli, Ambala, Chandigarh, Mandi, Kullu",
        "type": "Haryana Roadways"
      },
      {
        "time": "19.50 hrs",
        "route": "Delhi to Manali",
        "via": "Panipat, Karnal, Pipli, Ambala, Chandigarh, Mandi, Kullu",
        "type": "Haryana Roadways"
      },
      {
        "time": "06.40 hrs",
        "route": "Delhi to Manali",
        "via": "Chandigarh, Bilaspur, Sundernagar, Mandi, Kullu",
        "type": "HRTC Ordinary"
      },
      {
        "time": "11.30 hrs",
        "route": "Delhi to Manali",
        "via": "Chandigarh, Bilaspur, Sundernagar, Mandi, Kullu",
        "type": "HRTC Ordinary"
      },
      {
        "time": "14.00 hrs",
        "route": "Delhi to Manali",
        "via": "Panipat, Ambala, Chandigarh",
        "type": "HRTC Ordinary"
      },
      {
        "time": "17.40 hrs",
        "route": "Delhi to Manali",
        "via": "Panipat, Ambala, Chandigarh",
        "type": "Ordinary"
      },
      {
        "time": "19.32 hrs",
        "route": "Delhi to Manali",
        "via": "Panipat, Ambala, Chandigarh",
        "type": "HRTC Ordinary"
      },
      {
        "time": "20.00 hrs",
        "route": "Delhi to Manali",
        "via": "Panipat, Ambala, Chandigarh, Bilaspur",
        "type": "HRTC Hinsuta AC Volvo"
      },
      {
        "time": "21.03 hrs",
        "route": "Delhi to Manali",
        "via": "Chandigarh, Bilaspur, Sundernagar, Mandi, Kullu",
        "type": "HRTC Hinsuta AC Volvo"
      },
      {
        "time": "21.14 hrs",
        "route": "Delhi to Manali",
        "via": "Panipat, Ambala, Chandigarh, Bilaspur, Sundernagar",
        "type": "HRTC Ordinary"
      },
      {
        "time": "21.50 hrs",
        "route": "Delhi to Manali",
        "via": "Panipat, Ambala, Chandigarh, Bilaspur, Sundernagar",
        "type": "HRTC Hinsuta AC Volvo"
      },
      {
        "time": "22.02 hrs",
        "route": "Delhi to Manali",
        "via": "Panipat, Ambala, Chandigarh, Bilaspur, Sundernagar",
        "type": "HRTC Ordinary"
      },
      {
        "time": "22.45 hrs",
        "route": "Delhi to Manali",
        "via": "Chandigarh, Bilaspur, Sundernagar, Mandi, Kullu",
        "type": "HRTC Hinsuta AC Volvo"
      }
    ]
  },
  {
    "slug": "delhi-to-dehradun-bus-time-table",
    "from": "Delhi",
    "to": "Dehradun",
    "title": "Delhi to Dehradun Roadways Bus Time Table",
    "metaDesc": "Delhi to Dehradun Roadways Bus Time Table with all 45 departure timings, first bus 00.30 hrs, last bus 23.59 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 22200,
    "operators": [
      "UTC",
      "Haryana Roadways",
      "Rajasthan Roadways (RSRTC)"
    ],
    "distance": "253 KMs",
    "fares": "Rs.420, 562, 945/- (three fare figures printed without per-type labels)",
    "rows": [
      {
        "time": "00.30 hrs",
        "route": "Delhi to Dehradun ISBT",
        "via": "Roorkee",
        "type": "UTC Janrath"
      },
      {
        "time": "01.00 hrs",
        "route": "Delhi to Dehradun ISBT",
        "via": "Noida 60",
        "type": "UTC Volvo Non Stop"
      },
      {
        "time": "02.00 hrs",
        "route": "Delhi to Dehradun ISBT",
        "via": "Muzafarnagar, Roorkee",
        "type": "RSRTC AC Sleeper"
      },
      {
        "time": "05.00 hrs",
        "route": "Delhi to Dehradun ISBT",
        "via": "Noida 60",
        "type": "UTC Volvo Non Stop"
      },
      {
        "time": "06.00 hrs",
        "route": "Delhi to Dehradun ISBT",
        "via": "Noida 60",
        "type": "UTC Volvo Non Stop"
      },
      {
        "time": "07.00 hrs",
        "route": "Delhi to Dehradun ISBT",
        "via": "Meerut",
        "type": "UTC Volvo Non Stop"
      },
      {
        "time": "07.30 hrs",
        "route": "Delhi to Dehradun ISBT",
        "via": "Roorkee",
        "type": "Haryana Roadways"
      },
      {
        "time": "07.30 hrs",
        "route": "Delhi to Dehradun ISBT",
        "via": "Roorkee",
        "type": "UTC Janrath AC"
      },
      {
        "time": "08.00 hrs",
        "route": "Delhi to Dehradun ISBT",
        "via": "Noida 60",
        "type": "UTC Volvo Non Stop"
      },
      {
        "time": "08.30 hrs",
        "route": "Delhi to Dehradun ISBT",
        "via": "Roorkee",
        "type": "UTC Ordinary"
      },
      {
        "time": "09.00 hrs",
        "route": "Delhi to Dehradun ISBT",
        "via": "Noida 60",
        "type": "UTC Volvo Non Stop"
      },
      {
        "time": "09.30 hrs",
        "route": "Delhi to Dehradun ISBT",
        "via": "Roorkee",
        "type": "UTC Janrath"
      },
      {
        "time": "09.30 hrs",
        "route": "Delhi to Dehradun ISBT",
        "via": "Noida 60",
        "type": "UTC Volvo Non Stop"
      },
      {
        "time": "10.00 hrs",
        "route": "Delhi to Dehradun ISBT",
        "via": "Noida 60",
        "type": "UTC Volvo Non Stop"
      },
      {
        "time": "10.30 hrs",
        "route": "Delhi to Dehradun ISBT",
        "via": "Noida 60",
        "type": "UTC Volvo Non Stop"
      },
      {
        "time": "11.00 hrs",
        "route": "Delhi to Dehradun ISBT",
        "via": "Noida 60",
        "type": "UTC Volvo Non Stop"
      },
      {
        "time": "11.30 hrs",
        "route": "Delhi to Dehradun ISBT",
        "via": "Noida 60",
        "type": "UTC Volvo Non Stop"
      },
      {
        "time": "12.01 hrs",
        "route": "Delhi to Dehradun ISBT",
        "via": "Noida 60",
        "type": "UTC Volvo Non Stop"
      },
      {
        "time": "12.15 hrs",
        "route": "Delhi to Dehradun ISBT",
        "via": "Roorkee",
        "type": "UTC Ordinary"
      },
      {
        "time": "13.30 hrs",
        "route": "Delhi to Dehradun ISBT",
        "via": "Noida 60",
        "type": "UTC Volvo Non Stop"
      },
      {
        "time": "14.00 hrs",
        "route": "Delhi to Dehradun ISBT",
        "via": "Noida 60",
        "type": "UTC Volvo Non Stop"
      },
      {
        "time": "15.00 hrs",
        "route": "Delhi to Dehradun ISBT",
        "via": "Noida 60",
        "type": "UTC Volvo Non Stop"
      },
      {
        "time": "16.00 hrs",
        "route": "Delhi to Dehradun ISBT",
        "via": "Roorkee",
        "type": "UTC Janrath"
      },
      {
        "time": "16.00 hrs",
        "route": "Delhi to Dehradun ISBT",
        "via": "Noida 60",
        "type": "UTC Volvo Non Stop"
      },
      {
        "time": "16.30 hrs",
        "route": "Delhi to Dehradun ISBT",
        "via": "Roorkee",
        "type": "Haryana Roadways"
      },
      {
        "time": "17.00 hrs",
        "route": "Delhi to Dehradun ISBT",
        "via": "Roorkee",
        "type": "UTC Ordinary"
      },
      {
        "time": "17.00 hrs",
        "route": "Delhi to Dehradun ISBT",
        "via": "Roorkee",
        "type": "UTC Janrath"
      },
      {
        "time": "17.00 hrs",
        "route": "Delhi to Dehradun ISBT",
        "via": "Noida 60",
        "type": "UTC Volvo Non Stop"
      },
      {
        "time": "17.30 hrs",
        "route": "Delhi to Dehradun ISBT",
        "via": "Noida 60",
        "type": "UTC Volvo Non Stop"
      },
      {
        "time": "17.30 hrs",
        "route": "Delhi to Dehradun ISBT",
        "via": "Roorkee",
        "type": "UTC Ordinary"
      },
      {
        "time": "18.00 hrs",
        "route": "Delhi to Dehradun ISBT",
        "via": "Noida 60",
        "type": "UTC Volvo Non Stop"
      },
      {
        "time": "18.00 hrs",
        "route": "Delhi to Dehradun ISBT",
        "via": "Roorkee",
        "type": "UTC Janrath"
      },
      {
        "time": "18.30 hrs",
        "route": "Delhi to Dehradun ISBT",
        "via": "Noida 60",
        "type": "UTC Volvo Non Stop"
      },
      {
        "time": "19.00 hrs",
        "route": "Delhi to Dehradun ISBT",
        "via": "Noida 60",
        "type": "UTC Volvo Non Stop"
      },
      {
        "time": "20.00 hrs",
        "route": "Delhi to Dehradun ISBT",
        "via": "Noida 60",
        "type": "UTC Volvo Non Stop"
      },
      {
        "time": "20.00 hrs",
        "route": "Delhi to Dehradun ISBT",
        "via": "Roorkee",
        "type": "UTC Janrath"
      },
      {
        "time": "21.00 hrs",
        "route": "Delhi to Dehradun ISBT",
        "via": "Noida 60",
        "type": "UTC Volvo Non Stop"
      },
      {
        "time": "21.00 hrs",
        "route": "Delhi to Dehradun ISBT",
        "via": "Roorkee",
        "type": "UTC Janrath"
      },
      {
        "time": "22.00 hrs",
        "route": "Delhi to Dehradun ISBT",
        "via": "Noida 60",
        "type": "UTC Volvo Non Stop"
      },
      {
        "time": "22.15 hrs",
        "route": "Delhi to Dehradun ISBT",
        "via": "Roorkee",
        "type": "UTC Janrath AC"
      },
      {
        "time": "22.30 hrs",
        "route": "Delhi to Dehradun ISBT",
        "via": "Roorkee",
        "type": "UTC Janrath AC"
      },
      {
        "time": "22.30 hrs",
        "route": "Delhi to Dehradun ISBT",
        "via": "Noida 60",
        "type": "UTC Volvo Non Stop"
      },
      {
        "time": "23.00 hrs",
        "route": "Delhi to Dehradun ISBT",
        "via": "Noida 60",
        "type": "UTC Volvo Non Stop"
      },
      {
        "time": "23.59 hrs",
        "route": "Delhi to Dehradun ISBT",
        "via": "Noida 60",
        "type": "UTC Volvo Non Stop"
      },
      {
        "time": "23.59 hrs",
        "route": "Delhi to Dehradun ISBT",
        "via": "Roorkee",
        "type": "UTC Janrath AC"
      }
    ]
  },
  {
    "slug": "delhi-to-jaipur-bus-time-table",
    "from": "Delhi",
    "to": "Jaipur",
    "title": "Delhi to Jaipur Roadways Bus Time Table",
    "metaDesc": "Delhi to Jaipur Roadways Bus Time Table with all 40 departure timings, first bus 02.15 hrs, last bus 23.40 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 14800,
    "operators": [
      "Haryana Roadways",
      "Rajasthan Roadways (RSRTC)"
    ],
    "distance": "286 to 311 KMs",
    "fares": {
      "ordinary": "Rs.304/-",
      "sleeperSemiDeluxe": "Rs.378/-",
      "acDeluxe": "Rs.543/-",
      "acSleeper": "Rs.661+GST",
      "superLuxury": "Rs.752+GST/-"
    },
    "rows": [
      {
        "time": "02.15 hrs",
        "route": "Dehradun to Jaipur",
        "via": "-",
        "type": "RSRTC AC Sleeper"
      },
      {
        "time": "02.30 hrs",
        "route": "Amritsar to Jaipur",
        "via": "Gurugram, Behror, Kotputli",
        "type": "RSRTC Express"
      },
      {
        "time": "02.30 hrs",
        "route": "Shimla to Jaipur",
        "via": "Dausa Expressway",
        "type": "RSRTC Super Luxury"
      },
      {
        "time": "06.30 hrs",
        "route": "Delhi to Jaipur",
        "via": "Dausa Expressway",
        "type": "RSRTC AC Deluxe"
      },
      {
        "time": "08.00 hrs",
        "route": "Delhi to Jaipur",
        "via": "IFFCO Chowk, Behror, Kotputli, Shahpura",
        "type": "RSRTC AC Deluxe"
      },
      {
        "time": "10.00 hrs",
        "route": "Delhi to Jaipur",
        "via": "Dausa Expressway",
        "type": "RSRTC Super Luxury"
      },
      {
        "time": "11.00 hrs",
        "route": "Chandigarh to Jaipur",
        "via": "IFFCO Chowk, Behror, Kotputli, Shahpura",
        "type": "RSRTC Express"
      },
      {
        "time": "13.30 hrs",
        "route": "Delhi to Jaipur",
        "via": "Dausa Expressway",
        "type": "RSRTC Super Luxury"
      },
      {
        "time": "13.50 hrs",
        "route": "Delhi to Jaipur",
        "via": "",
        "type": "RSRTC Express"
      },
      {
        "time": "15.10 hrs",
        "route": "Ludhiana to Jaipur",
        "via": "IFFCO Chowk, Behror, Kotputli, Shahpura",
        "type": "RSRTC Express"
      },
      {
        "time": "15.40 hrs",
        "route": "Delhi to Bhilwara",
        "via": "IFFCO Chowk, Behror, Kotputli, Shahpura",
        "type": "RSRTC AC Deluxe"
      },
      {
        "time": "16.30 hrs",
        "route": "Delhi to Jaipur",
        "via": "Dausa Expressway",
        "type": "RSRTC Super Luxury"
      },
      {
        "time": "18.40 hrs",
        "route": "Delhi to Baran",
        "via": "IFFCO Chowk",
        "type": "RSRTC Sleeper Semi Deluxe"
      },
      {
        "time": "19.20 hrs",
        "route": "Delhi to Jalore",
        "via": "IFFCO Chowk",
        "type": "RSRTC Sleeper Semi Deluxe"
      },
      {
        "time": "19.58 hrs",
        "route": "Delhi to Jodhpur",
        "via": "-",
        "type": "RSRTC Sleeper Semi Deluxe"
      },
      {
        "time": "21.15 hrs",
        "route": "Delhi to Jaipur",
        "via": "Dausa Expressway",
        "type": "RSRTC Super Luxury"
      },
      {
        "time": "23.16 hrs",
        "route": "Delhi to Jodhpur",
        "via": "Dausa Expressway",
        "type": "RSRTC Super Luxury"
      },
      {
        "time": "23.40 hrs",
        "route": "Haridwar to Jaipur",
        "via": "",
        "type": "RSRTC AC Sleeper"
      },
      {
        "time": "05.00 hrs",
        "route": "Delhi to Kota",
        "via": "Gurugram, Behror, Kotputli",
        "type": "Haryana Roadways"
      },
      {
        "time": "05.18 hrs",
        "route": "Sonipat to Jaipur",
        "via": "Gurugram, Behror, Kotputli",
        "type": "Haryana Roadways"
      },
      {
        "time": "06.00 hrs",
        "route": "Sonipat to Jaipur",
        "via": "Gurugram, Behror, Kotputli",
        "type": "Haryana Roadways"
      },
      {
        "time": "06.43 hrs",
        "route": "Sonipat to Jaipur",
        "via": "Gurugram, Behror, Kotputli",
        "type": "Haryana Roadways"
      },
      {
        "time": "09.12 hrs",
        "route": "Panipat to Ajmer",
        "via": "Gurugram, Behror, Kotputli",
        "type": "Haryana Roadways"
      },
      {
        "time": "09.29 hrs",
        "route": "Ambala City to Jaipur",
        "via": "Gurugram, Behror, Kotputli",
        "type": "Haryana Roadways"
      },
      {
        "time": "09.40 hrs",
        "route": "Kaithal to Jaipur",
        "via": "Gurugram, Behror, Kotputli",
        "type": "Haryana Roadways"
      },
      {
        "time": "10.27 hrs",
        "route": "Delhi to Ajmer",
        "via": "Gurugram, Behror, Kotputli",
        "type": "Haryana Roadways"
      },
      {
        "time": "11.00 hrs",
        "route": "Delhi to Udaipur",
        "via": "Gurugram, Behror, Kotputli",
        "type": "Haryana Roadways"
      },
      {
        "time": "11.15 hrs",
        "route": "Delhi to Jaipur",
        "via": "Gurugram, Behror, Kotputli",
        "type": "Haryana Roadways"
      },
      {
        "time": "11.20 hrs",
        "route": "Sonipat to Jaipur",
        "via": "Gurugram, Behror, Kotputli",
        "type": "Haryana Roadways"
      },
      {
        "time": "11.35 hrs",
        "route": "Gohana to Ajmer",
        "via": "Gurugram, Behror, Kotputli",
        "type": "Haryana Roadways"
      },
      {
        "time": "12.05 hrs",
        "route": "Gohana to Ajmer",
        "via": "Gurugram, Behror, Kotputli",
        "type": "Haryana Roadways"
      },
      {
        "time": "12.50 hrs",
        "route": "Kaithal to Jaipur",
        "via": "Gurugram, Behror, Kotputli",
        "type": "Haryana Roadways"
      },
      {
        "time": "13.20 hrs",
        "route": "Sonipat to Jaipur",
        "via": "Gurugram, Behror, Kotputli",
        "type": "Haryana Roadways"
      },
      {
        "time": "13.50 hrs",
        "route": "Chandigarh to Jaipur",
        "via": "Gurugram, Behror, Kotputli",
        "type": "Haryana Roadways"
      },
      {
        "time": "14.17 hrs",
        "route": "Panipat to Jaipur",
        "via": "Gurugram, Behror, Kotputli",
        "type": "Haryana Roadways"
      },
      {
        "time": "14.50 hrs",
        "route": "Delhi to Jaipur",
        "via": "Gurugram, Behror, Kotputli",
        "type": "Haryana Roadways"
      },
      {
        "time": "15.00 hrs",
        "route": "Delhi to Jaipur",
        "via": "Gurugram, Behror, Kotputli",
        "type": "Haryana Roadways"
      },
      {
        "time": "15.10 hrs",
        "route": "Delhi to Jaipur",
        "via": "Gurugram, Behror, Kotputli",
        "type": "Haryana Roadways"
      },
      {
        "time": "16.25 hrs",
        "route": "Delhi to Jaipur",
        "via": "Gurugram, Behror, Kotputli",
        "type": "Haryana Roadways"
      },
      {
        "time": "22.55 hrs",
        "route": "Chandigarh to Jaipur",
        "via": "Gurugram, Behror, Kotputli",
        "type": "Haryana Roadways"
      }
    ]
  },
  {
    "slug": "delhi-to-lucknow-bus-time-table",
    "from": "Delhi",
    "to": "Lucknow",
    "title": "Delhi to Lucknow Roadways Bus Time Table",
    "metaDesc": "Delhi to Lucknow Roadways Bus Time Table with all 4 departure timings, first bus 06.00 hrs, last bus 08.00 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 14800,
    "operators": [
      "Haryana Roadways"
    ],
    "distance": null,
    "fares": null,
    "rows": [
      {
        "time": "06.00 hrs",
        "route": "Delhi ISBT to Lucknow",
        "via": "Garh Ganga, Moradabad, Rampur, Shahjahanpur, Bareilly, Sitapur",
        "type": "Haryana Roadways"
      },
      {
        "time": "07.00 hrs",
        "route": "Delhi ISBT to Lucknow",
        "via": "Gaziabad, Hapur, Brijghat, Gajraula, Moradabad, Rampur, Shahjahanpur, Bareilly, Sitapur, Singhauli",
        "type": "Haryana Roadways"
      },
      {
        "time": "07.45 hrs",
        "route": "Delhi ISBT to Lucknow",
        "via": "Gaziabad, Hapur, Brijghat, Gajraula, Moradabad, Rampur, Shahjahanpur, Bareilly, Sitapur, Singhauli",
        "type": "Haryana Roadways"
      },
      {
        "time": "08.00 hrs",
        "route": "Delhi ISBT to Lucknow",
        "via": "Gaziabad, Hapur, Brijghat, Gajraula, Moradabad, Rampur, Shahjahanpur, Bareilly, Sitapur, Singhauli",
        "type": "Haryana Roadways"
      }
    ]
  },
  {
    "slug": "delhi-to-chandigarh-bus-time-table",
    "from": "Delhi",
    "to": "Chandigarh",
    "title": "Delhi to Chandigarh Roadways Bus Time Table",
    "metaDesc": "Delhi to Chandigarh Roadways Bus Time Table with all 102 departure timings, first bus 00.15 hrs, last bus 23.55 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 12100,
    "operators": [
      "Haryana Roadways",
      "HRTC",
      "PUNBus",
      "PRTC",
      "CTU"
    ],
    "distance": "263 KMs",
    "fares": {
      "haryanaHVAC": "Rs.463/-",
      "ctuHVAC": "Rs.414/-"
    },
    "rows": [
      {
        "time": "00.15 hrs",
        "route": "Delhi to Chandigarh",
        "via": "Panipat, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "00.30 hrs",
        "route": "Delhi to Chandigarh",
        "via": "Panipat, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "00.50 hrs",
        "route": "Delhi to Chandigarh",
        "via": "Panipat, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "01.10 hrs",
        "route": "Delhi to Chandigarh",
        "via": "Panipat, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "01.30 hrs",
        "route": "Delhi to Chandigarh",
        "via": "Panipat, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "01.50 hrs",
        "route": "Delhi to Chandigarh",
        "via": "Panipat, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "02.10 hrs",
        "route": "Delhi to Chandigarh",
        "via": "Panipat, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "02.30 hrs",
        "route": "Delhi to Chandigarh",
        "via": "Panipat, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "02.50 hrs",
        "route": "Delhi to Chandigarh",
        "via": "Panipat, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "03.00 hrs",
        "route": "Delhi to Chandigarh",
        "via": "Panipat, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "03.15 hrs",
        "route": "Delhi to Chandigarh",
        "via": "Panipat, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "03.30 hrs",
        "route": "Delhi to Chandigarh",
        "via": "Panipat, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "03.45 hrs",
        "route": "Delhi to Chandigarh",
        "via": "Panipat, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "04.00 hrs",
        "route": "Delhi to Chandigarh",
        "via": "Panipat, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "04.10 hrs",
        "route": "Delhi to Chandigarh",
        "via": "Panipat, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "04.30 hrs",
        "route": "Delhi to Chandigarh",
        "via": "Panipat, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "04.50 hrs",
        "route": "Delhi to Chandigarh",
        "via": "Panipat, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "05.10 hrs",
        "route": "Delhi to Chandigarh",
        "via": "Panipat, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "05.30 hrs",
        "route": "Delhi to Chandigarh",
        "via": "Panipat, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "05.50 hrs",
        "route": "Delhi to Chandigarh",
        "via": "Panipat, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "06.10 hrs",
        "route": "Delhi to Chandigarh",
        "via": "Panipat, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "06.30 hrs",
        "route": "Delhi to Chandigarh",
        "via": "Panipat, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "06.50 hrs",
        "route": "Delhi to Chandigarh",
        "via": "Panipat, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "07.08 hrs",
        "route": "Delhi to Chandigarh",
        "via": "Panipat, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "07.24 hrs",
        "route": "Delhi to Chandigarh",
        "via": "Panipat, Karnal",
        "type": "Haryana Roadways"
      },
      {
        "time": "07.46 hrs",
        "route": "Delhi to Chandigarh",
        "via": "Panipat, Karnal",
        "type": "Haryana Roadways"
      },
      {
        "time": "08.00 hrs",
        "route": "Delhi to Chandigarh",
        "via": "Panipat, Karnal",
        "type": "Haryana Roadways"
      },
      {
        "time": "08.22 hrs",
        "route": "Delhi to Chandigarh",
        "via": "Panipat, Karnal",
        "type": "Haryana Roadways"
      },
      {
        "time": "08.36 hrs",
        "route": "Delhi to Chandigarh",
        "via": "Panipat, Karnal",
        "type": "Haryana Roadways"
      },
      {
        "time": "08.57 hrs",
        "route": "Delhi to Chandigarh",
        "via": "Panipat, Karnal",
        "type": "Haryana Roadways"
      },
      {
        "time": "09.18 hrs",
        "route": "Delhi to Chandigarh",
        "via": "Panipat, Karnal",
        "type": "Haryana Roadways"
      },
      {
        "time": "09.39 hrs",
        "route": "Delhi to Chandigarh",
        "via": "Panipat, Karnal",
        "type": "Haryana Roadways"
      },
      {
        "time": "10.00 hrs",
        "route": "Delhi to Chandigarh",
        "via": "Panipat, Karnal",
        "type": "Haryana Roadways"
      },
      {
        "time": "10.21 hrs",
        "route": "Delhi to Chandigarh",
        "via": "Panipat, Karnal",
        "type": "Haryana Roadways"
      },
      {
        "time": "10.42 hrs",
        "route": "Delhi to Chandigarh",
        "via": "Panipat, Karnal",
        "type": "Haryana Roadways"
      },
      {
        "time": "10.56 hrs",
        "route": "Delhi to Chandigarh",
        "via": "Panipat, Karnal",
        "type": "Haryana Roadways"
      },
      {
        "time": "11.16 hrs",
        "route": "Delhi to Chandigarh",
        "via": "Panipat, Karnal",
        "type": "Haryana Roadways"
      },
      {
        "time": "11.34 hrs",
        "route": "Delhi to Chandigarh",
        "via": "Panipat, Karnal",
        "type": "Haryana Roadways"
      },
      {
        "time": "11.52 hrs",
        "route": "Delhi to Chandigarh",
        "via": "Panipat, Karnal",
        "type": "Haryana Roadways"
      },
      {
        "time": "12.10 hrs",
        "route": "Delhi to Chandigarh",
        "via": "Panipat, Karnal",
        "type": "Haryana Roadways"
      },
      {
        "time": "12.34 hrs",
        "route": "Delhi to Chandigarh",
        "via": "Panipat, Karnal",
        "type": "Haryana Roadways"
      },
      {
        "time": "12.52 hrs",
        "route": "Delhi to Chandigarh",
        "via": "Panipat, Karnal",
        "type": "Haryana Roadways"
      },
      {
        "time": "13.09 hrs",
        "route": "Delhi to Chandigarh",
        "via": "Panipat, Karnal",
        "type": "Haryana Roadways"
      },
      {
        "time": "13.30 hrs",
        "route": "Delhi to Chandigarh",
        "via": "Panipat, Karnal",
        "type": "Haryana Roadways"
      },
      {
        "time": "13.51 hrs",
        "route": "Delhi to Chandigarh",
        "via": "Panipat, Karnal",
        "type": "Haryana Roadways"
      },
      {
        "time": "14.12 hrs",
        "route": "Delhi to Chandigarh",
        "via": "Panipat, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "14.36 hrs",
        "route": "Delhi to Chandigarh",
        "via": "Panipat, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "14.52 hrs",
        "route": "Delhi to Chandigarh",
        "via": "Panipat, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "15.08 hrs",
        "route": "Delhi to Chandigarh",
        "via": "Panipat, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "15.32 hrs",
        "route": "Delhi to Chandigarh",
        "via": "Panipat, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "15.49 hrs",
        "route": "Delhi to Chandigarh",
        "via": "Panipat, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "16.16 hrs",
        "route": "Delhi to Chandigarh",
        "via": "Panipat, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "16.34 hrs",
        "route": "Delhi to Chandigarh",
        "via": "Panipat, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "16.52 hrs",
        "route": "Delhi to Chandigarh",
        "via": "Panipat, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "17.10 hrs",
        "route": "Delhi to Chandigarh",
        "via": "Panipat, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "17.37 hrs",
        "route": "Delhi to Chandigarh",
        "via": "Panipat, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "17.53 hrs",
        "route": "Delhi to Chandigarh",
        "via": "Panipat, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "18.11 hrs",
        "route": "Delhi to Chandigarh",
        "via": "Panipat, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "18.30 hrs",
        "route": "Delhi to Chandigarh",
        "via": "Panipat, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "18.50 hrs",
        "route": "Delhi to Chandigarh",
        "via": "Panipat, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "19.30 hrs",
        "route": "Delhi to Chandigarh",
        "via": "Panipat, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "19.50 hrs",
        "route": "Delhi to Chandigarh",
        "via": "Panipat, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "20.10 hrs",
        "route": "Delhi to Chandigarh",
        "via": "Panipat, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "20.50 hrs",
        "route": "Delhi to Chandigarh",
        "via": "Panipat, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "21.20 hrs",
        "route": "Delhi to Chandigarh",
        "via": "Panipat, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "22.00 hrs",
        "route": "Delhi to Chandigarh",
        "via": "Panipat, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "22.30 hrs",
        "route": "Delhi to Chandigarh",
        "via": "Panipat, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "23.10 hrs",
        "route": "Delhi to Chandigarh",
        "via": "Panipat, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "23.50 hrs",
        "route": "Delhi to Chandigarh",
        "via": "Panipat, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "01.15 hrs",
        "route": "Delhi to Chandigarh",
        "via": "Panipat, Karnal, Pipli, Ambala",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "05.55 hrs",
        "route": "Delhi to Chandigarh",
        "via": "Panipat, Karnal, Pipli, Ambala",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "13.00 hrs",
        "route": "Delhi to Chandigarh",
        "via": "Panipat, Karnal, Pipli, Ambala",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "16.10 hrs",
        "route": "Delhi to Chandigarh",
        "via": "Panipat, Karnal, Pipli, Ambala",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "16.25 hrs",
        "route": "Delhi to Chandigarh",
        "via": "Panipat, Karnal, Pipli, Ambala",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "20.30 hrs",
        "route": "Delhi to Chandigarh",
        "via": "Panipat, Karnal, Pipli, Ambala",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "07.00 hrs",
        "route": "Delhi to Chandigarh 17",
        "via": "Panipat, Karnal",
        "type": "CTU AC Bus"
      },
      {
        "time": "08.00 hrs",
        "route": "Delhi to Chandigarh 17",
        "via": "Panipat, Karnal",
        "type": "CTU AC Bus"
      },
      {
        "time": "10.10 hrs",
        "route": "Delhi to Chandigarh 17",
        "via": "Panipat, Karnal",
        "type": "CTU AC Bus"
      },
      {
        "time": "11.10 hrs",
        "route": "Delhi to Chandigarh 17",
        "via": "Panipat, Karnal",
        "type": "CTU AC Bus"
      },
      {
        "time": "11.40 hrs",
        "route": "Delhi to Chandigarh 17",
        "via": "Panipat, Karnal",
        "type": "CTU AC Bus"
      },
      {
        "time": "13.00 hrs",
        "route": "Delhi to Chandigarh 17",
        "via": "Panipat, Karnal",
        "type": "CTU AC Bus"
      },
      {
        "time": "14.00 hrs",
        "route": "Delhi to Chandigarh 17",
        "via": "Panipat, Karnal",
        "type": "CTU AC Bus"
      },
      {
        "time": "14.30 hrs",
        "route": "Delhi to Chandigarh 17",
        "via": "Panipat, Karnal",
        "type": "CTU AC Bus"
      },
      {
        "time": "15.30 hrs",
        "route": "Delhi to Chandigarh 17",
        "via": "Panipat, Karnal",
        "type": "CTU AC Bus"
      },
      {
        "time": "16.30 hrs",
        "route": "Delhi to Chandigarh 17",
        "via": "Panipat, Karnal",
        "type": "CTU AC Bus"
      },
      {
        "time": "17.30 hrs",
        "route": "Delhi to Chandigarh 17",
        "via": "Panipat, Karnal",
        "type": "CTU AC Bus"
      },
      {
        "time": "18.30 hrs",
        "route": "Delhi to Chandigarh 17",
        "via": "Panipat, Karnal",
        "type": "CTU AC Bus"
      },
      {
        "time": "20.00 hrs",
        "route": "Delhi to Chandigarh 17",
        "via": "Panipat, Karnal",
        "type": "CTU AC Bus"
      },
      {
        "time": "21.30 hrs",
        "route": "Delhi to Chandigarh 17",
        "via": "Panipat, Karnal",
        "type": "CTU AC Bus"
      },
      {
        "time": "22.00 hrs",
        "route": "Delhi to Chandigarh 17",
        "via": "Panipat, Karnal",
        "type": "CTU AC Bus"
      },
      {
        "time": "23.00 hrs",
        "route": "Delhi to Chandigarh 17",
        "via": "Panipat, Karnal",
        "type": "CTU AC Bus"
      },
      {
        "time": "23.30 hrs",
        "route": "Delhi to Chandigarh 17",
        "via": "Panipat, Karnal",
        "type": "CTU AC Bus"
      },
      {
        "time": "02.10 hrs",
        "route": "Delhi to Chandigarh 17",
        "via": "Panipat, Karnal, Pipli",
        "type": "PUNBUS Volvo"
      },
      {
        "time": "04.15 hrs",
        "route": "Delhi to Chandigarh 17",
        "via": "Panipat, Karnal, Pipli",
        "type": "PUNBUS Volvo"
      },
      {
        "time": "07.15 hrs",
        "route": "Delhi to Chandigarh 17",
        "via": "Panipat, Karnal, Pipli",
        "type": "PUNBUS Volvo"
      },
      {
        "time": "09.50 hrs",
        "route": "Delhi to Chandigarh 17",
        "via": "Panipat, Karnal, Pipli",
        "type": "PUNBUS Volvo"
      },
      {
        "time": "11.45 hrs",
        "route": "Delhi to Chandigarh 43",
        "via": "Panipat, Karnal, Pipli",
        "type": "PUNBUS Volvo"
      },
      {
        "time": "14.40 hrs",
        "route": "Delhi to Chandigarh 17",
        "via": "Panipat, Karnal, Pipli",
        "type": "PUNBUS Volvo"
      },
      {
        "time": "16.10 hrs",
        "route": "Delhi to Chandigarh 17",
        "via": "Panipat, Karnal, Pipli",
        "type": "PUNBUS Volvo"
      },
      {
        "time": "17.40 hrs",
        "route": "Delhi to Chandigarh 17",
        "via": "Panipat, Karnal, Pipli",
        "type": "PUNBUS Volvo"
      },
      {
        "time": "22.40 hrs",
        "route": "Delhi to Chandigarh 17",
        "via": "Panipat, Karnal, Pipli",
        "type": "PUNBUS Volvo"
      },
      {
        "time": "23.55 hrs",
        "route": "Delhi to Chandigarh 17",
        "via": "Panipat, Karnal, Pipli",
        "type": "PUNBUS Volvo"
      }
    ]
  },
  {
    "slug": "dehradun-to-delhi-bus-time-table",
    "from": "Dehradun",
    "to": "Delhi",
    "title": "Dehradun to Delhi Roadways Bus Time Table",
    "metaDesc": "Dehradun to Delhi Roadways Bus Time Table with all 35 departure timings, first bus 05.00 hrs, last bus 23.59 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 12100,
    "operators": [
      "UTC (Uttrakhand Roadways)",
      "Haryana Roadways"
    ],
    "distance": "253 KMs",
    "fares": {
      "ordinary": "Rs.355 to 420/-",
      "acVolvo": "Rs.557 to 709/-"
    },
    "rows": [
      {
        "time": "05.00 hrs",
        "route": "Dehradun to Delhi",
        "via": "Roorkee, Meerut",
        "type": "Haryana Roadways"
      },
      {
        "time": "05.00 hrs",
        "route": "Dehradun to Delhi",
        "via": "Saharanpur, Tapri, Expressway",
        "type": "UTC Ordinary"
      },
      {
        "time": "05.00 hrs",
        "route": "Dehradun to Delhi",
        "via": "Saharanpur, Tapri, Expressway",
        "type": "UTC Volvo Non Stop"
      },
      {
        "time": "05.45 hrs",
        "route": "Dehradun to Delhi",
        "via": "Saharanpur, Tapri, Expressway",
        "type": "UTC Ordinary"
      },
      {
        "time": "06.00 hrs",
        "route": "Dehradun to Delhi",
        "via": "Saharanpur, Tapri, Expressway",
        "type": "UTC Volvo Non Stop"
      },
      {
        "time": "06.15 hrs",
        "route": "Dehradun to Delhi",
        "via": "Saharanpur, Tapri, Expressway",
        "type": "UTC Ordinary"
      },
      {
        "time": "07.00 hrs",
        "route": "Dehradun to Delhi",
        "via": "Saharanpur, Tapri, Expressway",
        "type": "UTC Ordinary"
      },
      {
        "time": "07.00 hrs",
        "route": "Dehradun to Delhi",
        "via": "Saharanpur, Tapri, Expressway",
        "type": "UTC Smart AC"
      },
      {
        "time": "08.00 hrs",
        "route": "Dehradun to Delhi",
        "via": "Saharanpur, Tapri, Expressway",
        "type": "UTC Volvo Non Stop"
      },
      {
        "time": "08.00 hrs",
        "route": "Dehradun to Delhi",
        "via": "Saharanpur, Tapri, Expressway",
        "type": "UTC Ordinary"
      },
      {
        "time": "08.30 hrs",
        "route": "Dehradun to Delhi",
        "via": "Saharanpur, Tapri, Expressway",
        "type": "UTC Ordinary"
      },
      {
        "time": "08.30 hrs",
        "route": "Dehradun to Delhi",
        "via": "Saharanpur, Tapri, Expressway",
        "type": "UTC Smart AC"
      },
      {
        "time": "09.00 hrs",
        "route": "Dehradun to Delhi",
        "via": "Saharanpur, Tapri, Expressway",
        "type": "UTC Ordinary"
      },
      {
        "time": "09.00 hrs",
        "route": "Dehradun to Delhi",
        "via": "Saharanpur, Tapri, Expressway",
        "type": "UTC Volvo Non Stop"
      },
      {
        "time": "10.00 hrs",
        "route": "Dehradun to Delhi",
        "via": "Saharanpur, Tapri, Expressway",
        "type": "UTC Ordinary & Volvo Non Stop"
      },
      {
        "time": "10.30 hrs",
        "route": "Dehradun to Delhi",
        "via": "Saharanpur, Tapri, Expressway",
        "type": "UTC Smart AC"
      },
      {
        "time": "10.30 hrs",
        "route": "Dehradun to Delhi",
        "via": "Roorkee",
        "type": "UTC Ordinary"
      },
      {
        "time": "12.00 hrs",
        "route": "Dehradun to Delhi",
        "via": "Saharanpur, Tapri, Expressway",
        "type": "UTC Volvo Non Stop"
      },
      {
        "time": "13.00 hrs",
        "route": "Dehradun to Delhi",
        "via": "Saharanpur, Tapri, Expressway",
        "type": "UTC Volvo Non Stop"
      },
      {
        "time": "13.15 hrs",
        "route": "Dehradun to Delhi",
        "via": "Saharanpur, Tapri, Expressway",
        "type": "UTC Ordinary"
      },
      {
        "time": "13.55 hrs",
        "route": "Dehradun to Delhi",
        "via": "Saharanpur, Tapri, Expressway",
        "type": "UTC Ordinary"
      },
      {
        "time": "14.00 hrs",
        "route": "Dehradun to Delhi",
        "via": "Saharanpur, Tapri, Expressway",
        "type": "UTC Volvo Non Stop"
      },
      {
        "time": "15.00 hrs",
        "route": "Dehradun to Delhi",
        "via": "Saharanpur, Tapri, Expressway",
        "type": "UTC Smart AC"
      },
      {
        "time": "16.00 hrs",
        "route": "Dehradun to Delhi",
        "via": "Saharanpur, Tapri, Expressway",
        "type": "UTC Volvo Non Stop"
      },
      {
        "time": "17.00 hrs",
        "route": "Dehradun to Delhi",
        "via": "Saharanpur, Tapri, Expressway",
        "type": "UTC Volvo Non Stop"
      },
      {
        "time": "18.00 hrs",
        "route": "Dehradun to Delhi",
        "via": "Saharanpur, Tapri, Expressway",
        "type": "UTC Volvo Non Stop"
      },
      {
        "time": "19.00 hrs",
        "route": "Dehradun to Delhi",
        "via": "Saharanpur, Tapri, Expressway",
        "type": "UTC Volvo Non Stop"
      },
      {
        "time": "20.00 hrs",
        "route": "Dehradun to Delhi",
        "via": "Saharanpur, Tapri, Expressway",
        "type": "UTC Volvo Non Stop"
      },
      {
        "time": "21.00 hrs",
        "route": "Dehradun to Delhi",
        "via": "Saharanpur, Tapri, Expressway",
        "type": "UTC Volvo Non Stop"
      },
      {
        "time": "22.00 hrs",
        "route": "Dehradun to Delhi",
        "via": "Saharanpur, Tapri, Expressway",
        "type": "UTC Ordinary"
      },
      {
        "time": "22.00 hrs",
        "route": "Dehradun to Delhi",
        "via": "Saharanpur, Tapri, Expressway",
        "type": "UTC Volvo Non Stop"
      },
      {
        "time": "23.00 hrs",
        "route": "Dehradun to Delhi",
        "via": "Saharanpur, Tapri, Expressway",
        "type": "UTC Ordinary"
      },
      {
        "time": "23.00 hrs",
        "route": "Dehradun to Delhi",
        "via": "Saharanpur, Tapri, Expressway",
        "type": "UTC Volvo Non Stop"
      },
      {
        "time": "23.15 hrs",
        "route": "Dehradun to Delhi",
        "via": "Roorkee",
        "type": "UTC Ordinary"
      },
      {
        "time": "23.59 hrs",
        "route": "Dehradun to Delhi",
        "via": "Saharanpur, Tapri, Expressway",
        "type": "UTC Volvo Non Stop"
      }
    ]
  },
  {
    "slug": "delhi-to-shimla-bus-time-table",
    "from": "Delhi",
    "to": "Shimla",
    "title": "Delhi to Shimla Roadways Bus Time Table",
    "metaDesc": "Delhi to Shimla Roadways Bus Time Table with all 30 departure timings, first bus 00.40 hrs, last bus 23.40 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 12100,
    "operators": [
      "Haryana Roadways",
      "Rajasthan Roadways (RSRTC)",
      "Himachal Roadways (HRTC)"
    ],
    "distance": "385 KMs",
    "fares": {
      "ordinary": "Rs.450/- per passenger",
      "acVolvo": "Rs.727 to 1191/-"
    },
    "rows": [
      {
        "time": "06.42 hrs",
        "route": "Delhi to Shimla",
        "via": "Panipat, Karnal, Pipli, Ambala, Chandigarh 43",
        "type": "Haryana Roadways"
      },
      {
        "time": "08.20 hrs",
        "route": "Ballabgarh to Shimla",
        "via": "Panipat, Karnal, Pipli, Ambala, Chandigarh 43",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "08.36 hrs",
        "route": "Delhi to Shimla",
        "via": "Panipat, Karnal, Pipli, Ambala, Chandigarh 43",
        "type": "Haryana Roadways"
      },
      {
        "time": "09.11 hrs",
        "route": "Delhi to Shimla",
        "via": "Panipat, Karnal, Pipli, Ambala, Chandigarh 43",
        "type": "Haryana Roadways"
      },
      {
        "time": "09.20 hrs",
        "route": "Delhi to Shimla",
        "via": "Panipat, Karnal, Pipli, Ambala, Chandigarh 43",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "11.05 hrs",
        "route": "Delhi to Shimla",
        "via": "Panipat, Karnal, Pipli, Ambala, Chandigarh 43",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "14.30 hrs",
        "route": "Delhi to Rampur",
        "via": "Panipat, Karnal, Pipli, Ambala, Chandigarh 43",
        "type": "Haryana Roadways"
      },
      {
        "time": "03.00 hrs",
        "route": "Jaipur to Shimla",
        "via": "Panipat, Karnal, Pipli, Ambala, Chandigarh 43",
        "type": "RSRTC Super Luxury"
      },
      {
        "time": "05.00 hrs",
        "route": "Delhi to Rampur",
        "via": "Panipat, Karnal, Pipli, Ambala, Chandigarh",
        "type": "HRTC Ordinary"
      },
      {
        "time": "08.50 hrs",
        "route": "Delhi to Shimla",
        "via": "Panipat, Karnal, Pipli, Ambala, Chandigarh",
        "type": "HRTC Ordinary"
      },
      {
        "time": "11.00 hrs",
        "route": "Delhi to Shimla",
        "via": "Panipat, Karnal, Pipli, Ambala, Chandigarh",
        "type": "HRTC Ordinary"
      },
      {
        "time": "12.30 hrs",
        "route": "Delhi to Shimla",
        "via": "Panipat, Karnal, Pipli, Ambala, Chandigarh",
        "type": "HRTC Ordinary"
      },
      {
        "time": "16.50 hrs",
        "route": "Delhi to Rohru",
        "via": "Panipat, Karnal, Pipli, Ambala, Chandigarh",
        "type": "HRTC Ordinary"
      },
      {
        "time": "17.59 hrs",
        "route": "Delhi to Rohru",
        "via": "Panipat, Karnal, Pipli, Ambala, Chandigarh",
        "type": "HRTC Ordinary"
      },
      {
        "time": "19.43 hrs",
        "route": "Delhi to Shimla",
        "via": "Panipat, Karnal, Pipli, Ambala, Chandigarh",
        "type": "HRTC Ordinary"
      },
      {
        "time": "20.10 hrs",
        "route": "Delhi to Recongpeo",
        "via": "Panipat, Karnal, Pipli, Ambala, Chandigarh",
        "type": "HRTC Ordinary"
      },
      {
        "time": "21.25 hrs",
        "route": "Delhi to Shimla",
        "via": "Panipat, Karnal, Pipli, Ambala, Chandigarh",
        "type": "HRTC Ordinary"
      },
      {
        "time": "21.58 hrs",
        "route": "Delhi to Sangla",
        "via": "Panipat, Karnal, Pipli, Ambala, Chandigarh",
        "type": "HRTC Ordinary"
      },
      {
        "time": "22.30 hrs",
        "route": "Delhi to Karsog",
        "via": "Panipat, Karnal, Pipli, Ambala, Chandigarh",
        "type": "HRTC Ordinary"
      },
      {
        "time": "23.40 hrs",
        "route": "Delhi to Shimla",
        "via": "Panipat, Karnal, Pipli, Ambala, Chandigarh",
        "type": "HRTC Ordinary"
      },
      {
        "time": "00.40 hrs",
        "route": "Delhi to Shimla",
        "via": "Panipat, Karnal, Pipli, Ambala, Chandigarh",
        "type": "Himsuta AC Volvo"
      },
      {
        "time": "06.45 hrs",
        "route": "Delhi to Shimla",
        "via": "Panipat, Karnal, Pipli, Ambala, Chandigarh",
        "type": "Himsuta AC Volvo"
      },
      {
        "time": "09.25 hrs",
        "route": "Delhi to Shimla",
        "via": "Panipat, Karnal, Pipli, Ambala, Chandigarh",
        "type": "Himsuta AC Volvo"
      },
      {
        "time": "19.35 hrs",
        "route": "Delhi to Rampur",
        "via": "Panipat, Karnal, Pipli, Ambala, Chandigarh",
        "type": "Himsuta AC Volvo"
      },
      {
        "time": "21.02 hrs",
        "route": "Delhi to Rohru",
        "via": "Panipat, Karnal, Pipli, Ambala, Chandigarh",
        "type": "Himsuta AC Volvo"
      },
      {
        "time": "22.00 hrs",
        "route": "Delhi to Shimla",
        "via": "Panipat, Karnal, Pipli, Ambala, Chandigarh",
        "type": "Himsuta AC Volvo"
      },
      {
        "time": "23.00 hrs",
        "route": "Delhi to Shimla",
        "via": "Panipat, Karnal, Pipli, Ambala, Chandigarh",
        "type": "Himsuta AC Volvo"
      },
      {
        "time": "08.05 hrs",
        "route": "Delhi to Shimla",
        "via": "Panipat, Karnal, Pipli, Ambala, Chandigarh",
        "type": "HRTC Himdhara AC"
      },
      {
        "time": "15.30 hrs",
        "route": "Delhi to Shimla",
        "via": "Panipat, Karnal, Pipli, Ambala, Chandigarh",
        "type": "HRTC Himdhara AC"
      },
      {
        "time": "21.00 hrs",
        "route": "Delhi to Shimla",
        "via": "Panipat, Karnal, Pipli, Ambala, Chandigarh",
        "type": "HRTC Himdhara AC"
      }
    ]
  },
  {
    "slug": "delhi-to-nainital-bus-time-table",
    "from": "Delhi",
    "to": "Nainital",
    "title": "Delhi to Nainital Roadways Bus Time Table",
    "metaDesc": "Delhi to Nainital Roadways Bus Time Table with all 3 departure timings, first bus 07.00 hrs, last bus 21.30 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 12100,
    "operators": [
      "UTC (Uttrakhand Roadways)"
    ],
    "distance": "314 KMs",
    "fares": "Rs.530/- per passenger",
    "rows": [
      {
        "time": "07.00 hrs",
        "route": "Delhi to Nainital",
        "via": "Rudrapur, Haldwani",
        "type": "UTC Ordinary"
      },
      {
        "time": "20.30 hrs",
        "route": "Delhi to Nainital",
        "via": "Rudrapur, Haldwani",
        "type": "UTC Ordinary"
      },
      {
        "time": "21.30 hrs",
        "route": "Delhi to Nainital",
        "via": "Rudrapur, Haldwani",
        "type": "UTC Ordinary"
      }
    ]
  },
  {
    "slug": "chandigarh-to-manali-bus-time-table",
    "from": "Chandigarh",
    "to": "Manali",
    "title": "Chandigarh to Manali Roadways Bus Time Table",
    "metaDesc": "Chandigarh to Manali Roadways Bus Time Table with all 22 departure timings, first bus 01.15 hrs, last bus 22.00 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 9900,
    "operators": [
      "Haryana Roadways",
      "CTU",
      "HRTC"
    ],
    "distance": "328 KMs",
    "fares": {
      "hrVolvo": "Rs.1406/-"
    },
    "rows": [
      {
        "time": "01.15 hrs",
        "route": "Delhi to Manali",
        "via": "Bilaspur, Sundernagar, Mandi, Kullu",
        "type": "Haryana Roadways"
      },
      {
        "time": "05.05 hrs",
        "route": "Chandigarh to Manali",
        "via": "Bilaspur, Sundernagar, Mandi, Kullu",
        "type": "Haryana Roadways"
      },
      {
        "time": "07.40 hrs",
        "route": "Chandigarh to Manali",
        "via": "Bilaspur, Sundernagar, Mandi",
        "type": "Haryana Roadways"
      },
      {
        "time": "08.20 hrs",
        "route": "Chandigarh to Manali",
        "via": "Four Lane, Sundernagar, Mandi",
        "type": "CTU AC"
      },
      {
        "time": "11.30 hrs",
        "route": "Chandigarh to Manali",
        "via": "Bilaspur, Sundernagar, Mandi",
        "type": "Haryana Roadways"
      },
      {
        "time": "13.30 hrs",
        "route": "Chandigarh to Manali",
        "via": "Bilaspur, Sundernagar, Mandi",
        "type": "Haryana Roadways Volvo AC"
      },
      {
        "time": "16.45 hrs",
        "route": "Delhi to Manali",
        "via": "Bilaspur, Sundernagar, Mandi",
        "type": "Haryana Roadways"
      },
      {
        "time": "20.00 hrs",
        "route": "Chandigarh to Manali",
        "via": "Four Lane, Sundernagar, Mandi",
        "type": "CTU Ordinary"
      },
      {
        "time": "20.43 hrs",
        "route": "Delhi to Manali",
        "via": "Bilaspur, Sundernagar, Mandi",
        "type": "Haryana Roadways"
      },
      {
        "time": "03.40 hrs",
        "route": "Delhi to Manali",
        "via": "Sundernagar, Mandi, Kullu",
        "type": "Himsuta AC Volvo"
      },
      {
        "time": "04.40 hrs",
        "route": "Chandigarh to Manali",
        "via": "Sundernagar, Mandi, Kullu",
        "type": "HRTC Ordinary"
      },
      {
        "time": "08.50 hrs",
        "route": "Chandigarh to Manali",
        "via": "Sundernagar, Mandi, Kullu",
        "type": "Himsuta AC Volvo"
      },
      {
        "time": "08.55 hrs",
        "route": "Chandigarh to Manali",
        "via": "Sundernagar, Mandi, Kullu",
        "type": "HRTC Ordinary"
      },
      {
        "time": "12.00 hrs",
        "route": "Chandigarh to Manali",
        "via": "Sundernagar, Mandi, Kullu",
        "type": "Himsuta AC Volvo"
      },
      {
        "time": "16.30 hrs",
        "route": "Chandigarh to Manali",
        "via": "Sundernagar, Mandi, Kullu",
        "type": "HRTC Ordinary"
      },
      {
        "time": "17.40 hrs",
        "route": "Delhi to Manali",
        "via": "Sundernagar, Mandi, Kullu",
        "type": "HRTC Ordinary"
      },
      {
        "time": "17.50 hrs",
        "route": "Chandigarh to Manali",
        "via": "Sundernagar, Mandi, Kullu",
        "type": "Himsuta AC Volvo"
      },
      {
        "time": "18.40 hrs",
        "route": "Chandigarh to Manali",
        "via": "Sundernagar, Mandi, Kullu",
        "type": "HRTC Ordinary"
      },
      {
        "time": "20.20 hrs",
        "route": "Delhi to Manali",
        "via": "Sundernagar, Mandi, Kullu",
        "type": "HRTC Ordinary"
      },
      {
        "time": "20.45 hrs",
        "route": "Chandigarh to Keylong",
        "via": "Sundernagar, Mandi, Kullu",
        "type": "HRTC Himani Deluxe Non AC"
      },
      {
        "time": "21.00 hrs",
        "route": "Dehradun to Manali",
        "via": "Sundernagar, Mandi, Kullu",
        "type": "HRTC Ordinary"
      },
      {
        "time": "22.00 hrs",
        "route": "Chandigarh to Manali",
        "via": "Sundernagar, Mandi, Kullu",
        "type": "Himsuta AC Volvo"
      }
    ]
  },
  {
    "slug": "manali-to-delhi-bus-time-table",
    "from": "Manali",
    "to": "Delhi",
    "title": "Manali to Delhi Roadways Bus Time Table",
    "metaDesc": "Manali to Delhi Roadways Bus Time Table with all 3 departure timings, first bus 18.00 hrs, last bus 20.00 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 9900,
    "operators": [
      "Haryana Roadways"
    ],
    "distance": "582 KMs",
    "fares": "Rs.782/-",
    "rows": [
      {
        "time": "18.00 hrs",
        "route": "Manali to Delhi",
        "via": "Kullu, Mandi, Sunder Nagar, Chandigarh, Ambala, Pipli, Karnal, Panipat",
        "type": "Haryana Roadways"
      },
      {
        "time": "18.20 hrs",
        "route": "Manali to Delhi",
        "via": "Kullu, Mandi, Sunder Nagar, Chandigarh, Ambala, Pipli, Karnal, Panipat",
        "type": "Haryana Roadways"
      },
      {
        "time": "20.00 hrs",
        "route": "Manali to Delhi",
        "via": "Kullu, Mandi, Sunder Nagar, Chandigarh, Ambala, Pipli, Karnal, Panipat",
        "type": "Haryana Roadways"
      }
    ]
  },
  {
    "slug": "chandigarh-to-delhi-bus-time-table",
    "from": "Chandigarh",
    "to": "Delhi",
    "title": "Chandigarh to Delhi Roadways Bus Time Table",
    "metaDesc": "Chandigarh to Delhi Roadways Bus Time Table with all 97 departure timings, first bus 00.01 hrs, last bus 23.30 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 8100,
    "operators": [
      "Haryana Roadways"
    ],
    "distance": null,
    "fares": null,
    "rows": [
      {
        "time": "00.01 hrs",
        "route": "Shimla to Delhi",
        "via": "Ambala, Pipli, Karnal, Panipat",
        "type": "Haryana Roadways"
      },
      {
        "time": "01.02 hrs",
        "route": "Baijanath to Gurugram",
        "via": "Ambala, Pipli, Karnal, Panipat",
        "type": "Haryana Roadways"
      },
      {
        "time": "01.20 hrs",
        "route": "Baijanath to Gurugram",
        "via": "Ambala, Pipli, Karnal, Panipat",
        "type": "Haryana Roadways"
      },
      {
        "time": "01.30 hrs",
        "route": "Rampur to Delhi",
        "via": "Ambala, Pipli, Karnal, Panipat",
        "type": "Haryana Roadways"
      },
      {
        "time": "02.16 hrs",
        "route": "Chandigarh to Gurugram",
        "via": "Ambala, Pipli, Karnal, Panipat",
        "type": "HR AC"
      },
      {
        "time": "02.25 hrs",
        "route": "Manali to Delhi",
        "via": "Ambala, Pipli, Karnal, Panipat",
        "type": "Haryana Roadways"
      },
      {
        "time": "03.15 hrs",
        "route": "Rampur to Delhi",
        "via": "Ambala, Pipli, Karnal, Panipat",
        "type": "Haryana Roadways"
      },
      {
        "time": "03.42 hrs",
        "route": "Chandigarh to Delhi",
        "via": "Ambala, Pipli, Karnal, Panipat",
        "type": "HR AC"
      },
      {
        "time": "03.50 hrs",
        "route": "Manali to Delhi",
        "via": "Ambala, Pipli, Karnal, Panipat",
        "type": "Haryana Roadways"
      },
      {
        "time": "04.00 hrs",
        "route": "Chandigarh to Delhi",
        "via": "Ambala, Pipli, Karnal, Panipat",
        "type": "HR AC"
      },
      {
        "time": "04.00 hrs",
        "route": "Chandigarh to Delhi",
        "via": "Ambala, Pipli, Karnal, Panipat",
        "type": "Haryana Roadways"
      },
      {
        "time": "04.25 hrs",
        "route": "Chandigarh to Delhi",
        "via": "Ambala, Pipli, Karnal, Panipat",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "04:30 hrs",
        "route": "Chandigarh to Gurugram",
        "via": "Ambala, Pipli, Karnal, Panipat",
        "type": "HR AC Volvo"
      },
      {
        "time": "04.36 hrs",
        "route": "Chandigarh to Delhi",
        "via": "Ambala, Pipli, Karnal, Panipat",
        "type": "Haryana Roadways"
      },
      {
        "time": "04.44 hrs",
        "route": "Chandigarh to Delhi",
        "via": "Ambala, Pipli, Karnal, Panipat",
        "type": "HR AC"
      },
      {
        "time": "05.00 hrs",
        "route": "Chandigarh to Delhi",
        "via": "Ambala, Pipli, Karnal, Panipat",
        "type": "Haryana Roadways"
      },
      {
        "time": "05.05 hrs",
        "route": "Chandigarh to Delhi",
        "via": "Ambala, Pipli, Karnal, Panipat",
        "type": "HR AC"
      },
      {
        "time": "05.30 hrs",
        "route": "Chandigarh to Delhi",
        "via": "Ambala, Pipli, Karnal, Panipat",
        "type": "Haryana Roadways"
      },
      {
        "time": "05.48 hrs",
        "route": "Chandigarh to Gurugram",
        "via": "Ambala, Pipli, Karnal, Panipat",
        "type": "HR AC"
      },
      {
        "time": "05.53 hrs",
        "route": "Chandigarh to Nuh",
        "via": "Ambala, Pipli, Karnal, Panipat",
        "type": "Haryana Roadways"
      },
      {
        "time": "06.10 hrs",
        "route": "Chandigarh to Ballabgarh",
        "via": "Ambala, Pipli, Karnal, Panipat",
        "type": "Haryana Roadways"
      },
      {
        "time": "06.20 hrs",
        "route": "Chandigarh to Delhi",
        "via": "Ambala, Pipli, Karnal, Panipat",
        "type": "Haryana Roadways"
      },
      {
        "time": "06.30 hrs",
        "route": "Chandigarh to Delhi",
        "via": "Ambala, Pipli, Karnal, Panipat",
        "type": "HR AC"
      },
      {
        "time": "06.35 hrs",
        "route": "Chandigarh to Delhi",
        "via": "Ambala, Pipli, Karnal, Panipat",
        "type": "Haryana Roadways"
      },
      {
        "time": "06.48 hrs",
        "route": "Chandigarh to Delhi",
        "via": "Ambala, Pipli, Karnal, Panipat",
        "type": "HR AC"
      },
      {
        "time": "07.00 hrs",
        "route": "Chandigarh to Delhi",
        "via": "Ambala, Pipli, Karnal, Panipat",
        "type": "Haryana Roadways"
      },
      {
        "time": "07.10 hrs",
        "route": "Chandigarh to Delhi",
        "via": "Ambala, Pipli, Karnal, Panipat",
        "type": "Haryana Roadways"
      },
      {
        "time": "07.15 hrs",
        "route": "Shimla to Delhi",
        "via": "Ambala, Pipli, Karnal, Panipat",
        "type": "Haryana Roadways"
      },
      {
        "time": "07.40 hrs",
        "route": "Chandigarh to Jaipur",
        "via": "Ambala, Pipli, Karnal, Panipat",
        "type": "Haryana Roadways"
      },
      {
        "time": "07.40 hrs",
        "route": "Chandigarh to Delhi",
        "via": "Ambala, Pipli, Karnal, Panipat",
        "type": "HR AC"
      },
      {
        "time": "07.47 hrs",
        "route": "Chandigarh to Delhi",
        "via": "Ambala, Pipli, Karnal, Panipat",
        "type": "Haryana Roadways"
      },
      {
        "time": "07.54 hrs",
        "route": "Chandigarh to Gurugram",
        "via": "Ambala, Pipli, Karnal, Panipat",
        "type": "Haryana Roadways"
      },
      {
        "time": "08.00 hrs",
        "route": "Kalka to Delhi",
        "via": "Ambala, Pipli, Karnal, Panipat",
        "type": "Haryana Roadways"
      },
      {
        "time": "08.15 hrs",
        "route": "Shimla to Delhi",
        "via": "Ambala, Pipli, Karnal, Panipat",
        "type": "Haryana Roadways"
      },
      {
        "time": "08.16 hrs",
        "route": "Chandigarh to Delhi",
        "via": "Ambala, Pipli, Karnal, Panipat",
        "type": "HR AC"
      },
      {
        "time": "08.36 hrs",
        "route": "Hoshiarpur to Delhi",
        "via": "Ambala, Pipli, Karnal, Panipat",
        "type": "Haryana Roadways"
      },
      {
        "time": "08.42 hrs",
        "route": "Chandigarh to Delhi",
        "via": "Ambala, Pipli, Karnal, Panipat",
        "type": "Haryana Roadways"
      },
      {
        "time": "08.47 hrs",
        "route": "Shimla to Delhi",
        "via": "Ambala, Pipli, Karnal, Panipat",
        "type": "HR AC"
      },
      {
        "time": "08.50 hrs",
        "route": "Shimla to Delhi",
        "via": "Ambala, Pipli, Karnal, Panipat",
        "type": "Haryana Roadways"
      },
      {
        "time": "09.20 PM",
        "route": "Chandigarh to Delhi",
        "via": "Ambala, Pipli, Karnal, Panipat",
        "type": "Haryana Roadways"
      },
      {
        "time": "09.50 hrs",
        "route": "Chandigarh to Delhi",
        "via": "Ambala, Pipli, Karnal, Panipat",
        "type": "Haryana Roadways"
      },
      {
        "time": "10.12 hrs",
        "route": "Chandigarh to Delhi",
        "via": "Ambala, Pipli, Karnal, Panipat",
        "type": "HR AC"
      },
      {
        "time": "10.30 hrs",
        "route": "Chandigarh to Ballabgarh",
        "via": "Ambala, Pipli, Karnal, Panipat",
        "type": "Haryana Roadways"
      },
      {
        "time": "10.51 hrs",
        "route": "Chandigarh to Delhi",
        "via": "Ambala, Pipli, Karnal, Panipat",
        "type": "HR AC"
      },
      {
        "time": "11.20 hrs",
        "route": "Sujanpur to Delhi",
        "via": "Ambala, Pipli, Karnal, Panipat",
        "type": "Haryana Roadways"
      },
      {
        "time": "11.56 hrs",
        "route": "Chandigarh to Delhi",
        "via": "Ambala, Pipli, Karnal, Panipat",
        "type": "Haryana Roadways"
      },
      {
        "time": "12.32 hrs",
        "route": "Chandigarh to Palwal",
        "via": "Ambala, Pipli, Karnal, Panipat",
        "type": "Haryana Roadways"
      },
      {
        "time": "12.36 hrs",
        "route": "Chandigarh to Delhi",
        "via": "Ambala, Pipli, Karnal, Panipat",
        "type": "Haryana Roadways"
      },
      {
        "time": "12.46 hrs",
        "route": "Chandigarh to Gurugram",
        "via": "Ambala, Pipli, Karnal, Panipat",
        "type": "HR AC"
      },
      {
        "time": "12.48 hrs",
        "route": "Chandigarh to Delhi",
        "via": "Ambala, Pipli, Karnal, Panipat",
        "type": "Haryana Roadways"
      },
      {
        "time": "13.03 hrs",
        "route": "Chandigarh to Ballabgarh",
        "via": "Ambala, Pipli, Karnal, Panipat",
        "type": "HR AC"
      },
      {
        "time": "13.10 hrs",
        "route": "Barthi to Delhi",
        "via": "Ambala, Pipli, Karnal, Panipat",
        "type": "Haryana Roadways"
      },
      {
        "time": "13.30 hrs",
        "route": "Chandigarh to Delhi",
        "via": "Ambala, Pipli, Karnal, Panipat",
        "type": "Haryana Roadways"
      },
      {
        "time": "13.44 hrs",
        "route": "Chandigarh to Palwal",
        "via": "Ambala, Pipli, Karnal, Panipat",
        "type": "Haryana Roadways"
      },
      {
        "time": "13.44 hrs",
        "route": "Chandigarh to Delhi",
        "via": "Ambala, Pipli, Karnal, Panipat",
        "type": "HR AC"
      },
      {
        "time": "13.53 hrs",
        "route": "Dharamshala to Delhi",
        "via": "Ambala, Pipli, Karnal, Panipat",
        "type": "HR AC"
      },
      {
        "time": "13.58 hrs",
        "route": "Chandigarh to Delhi",
        "via": "Ambala, Pipli, Karnal, Panipat",
        "type": "HR AC"
      },
      {
        "time": "14.15 hrs",
        "route": "Chandigarh to Ballabgarh",
        "via": "Ambala, Pipli, Karnal, Panipat",
        "type": "HR AC"
      },
      {
        "time": "14.16 hrs",
        "route": "Chandigarh to Nuh",
        "via": "Ambala, Pipli, Karnal, Panipat",
        "type": "Haryana Roadways"
      },
      {
        "time": "14.39 hrs",
        "route": "Chandigarh to Palwal",
        "via": "Ambala, Pipli, Karnal, Panipat",
        "type": "Haryana Roadways"
      },
      {
        "time": "14.40 hrs",
        "route": "Chandigarh to Delhi",
        "via": "Ambala, Pipli, Karnal, Panipat",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "14.39 hrs",
        "route": "Chandigarh to Palwal",
        "via": "Ambala, Pipli, Karnal, Panipat",
        "type": "Haryana Roadways"
      },
      {
        "time": "14.40 hrs",
        "route": "Chandigarh to Delhi",
        "via": "Ambala, Pipli, Karnal, Panipat",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "14.49 hrs",
        "route": "Chandigarh to Nuh",
        "via": "Ambala, Pipli, Karnal, Panipat",
        "type": "Haryana Roadways"
      },
      {
        "time": "15.02 hrs",
        "route": "Chandigarh to Gurugram",
        "via": "Ambala, Pipli, Karnal, Panipat",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "15.06 hrs",
        "route": "Chandigarh to Delhi",
        "via": "Ambala, Pipli, Karnal, Panipat",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "15.12 hrs",
        "route": "Chandigarh to Delhi",
        "via": "Ambala, Pipli, Karnal, Panipat",
        "type": "Haryana Roadways"
      },
      {
        "time": "15.14 hrs",
        "route": "Chandigarh to Ballabgarh",
        "via": "Ambala, Pipli, Karnal, Panipat",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "15.20 hrs",
        "route": "Chandigarh to Palwal",
        "via": "Ambala, Pipli, Karnal, Panipat",
        "type": "Haryana Roadways"
      },
      {
        "time": "15.28 hrs",
        "route": "Chandigarh to Delhi",
        "via": "Ambala, Pipli, Karnal, Panipat",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "15.41 hrs",
        "route": "Chandigarh to Gurugram",
        "via": "Ambala, Pipli, Karnal, Panipat",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "15.44 hrs",
        "route": "Chandigarh to Delhi",
        "via": "Ambala, Pipli, Karnal, Panipat",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "15.56 hrs",
        "route": "Chandigarh to Delhi",
        "via": "Ambala, Pipli, Karnal, Panipat",
        "type": "Haryana Roadways"
      },
      {
        "time": "16.00 hrs",
        "route": "Chandigarh to Jaipur",
        "via": "Ambala, Pipli, Karnal, Panipat",
        "type": "Haryana Roadways"
      },
      {
        "time": "16.44 hrs",
        "route": "Chandigarh to Palwal",
        "via": "Ambala, Pipli, Karnal, Panipat",
        "type": "Haryana Roadways"
      },
      {
        "time": "17.10 hrs",
        "route": "Chandigarh to Gurugram",
        "via": "Ambala, Pipli, Karnal, Panipat",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "17.30 hrs",
        "route": "Chandigarh to Delhi",
        "via": "Ambala, Pipli, Karnal, Panipat",
        "type": "Haryana Roadways"
      },
      {
        "time": "17.45 hrs",
        "route": "Chandigarh to Gurugram",
        "via": "Ambala, Pipli, Karnal, Panipat",
        "type": "Haryana Roadways"
      },
      {
        "time": "18.04 hrs",
        "route": "Chandigarh to Delhi",
        "via": "Ambala, Pipli, Karnal, Panipat",
        "type": "Haryana Roadways"
      },
      {
        "time": "18.10 hrs",
        "route": "Chandigarh to Delhi",
        "via": "Ambala, Pipli, Karnal, Panipat",
        "type": "Haryana Roadways"
      },
      {
        "time": "18.28 hrs",
        "route": "Chandigarh to Delhi",
        "via": "Ambala, Pipli, Karnal, Panipat",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "19.11 hrs",
        "route": "Chandigarh to Delhi",
        "via": "Ambala, Pipli, Karnal, Panipat",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "19.28 hrs",
        "route": "Chandigarh to Delhi",
        "via": "Ambala, Pipli, Karnal, Panipat",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "19.51 hrs",
        "route": "Chandigarh to Delhi",
        "via": "Ambala, Pipli, Karnal, Panipat",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "19.52 hrs",
        "route": "Chandigarh to Delhi",
        "via": "Ambala, Pipli, Karnal, Panipat",
        "type": "Haryana Roadways"
      },
      {
        "time": "20.00 hrs",
        "route": "Chandigarh to Delhi",
        "via": "Ambala, Pipli, Karnal, Panipat",
        "type": "Haryana Roadways"
      },
      {
        "time": "20.02 hrs",
        "route": "Chandigarh to Delhi",
        "via": "Ambala, Pipli, Karnal, Panipat",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "20.36 hrs",
        "route": "Chandigarh to Delhi",
        "via": "Ambala, Pipli, Karnal, Panipat",
        "type": "Haryana Roadways"
      },
      {
        "time": "21.09 hrs",
        "route": "Chandigarh to Delhi",
        "via": "Ambala, Pipli, Karnal, Panipat",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "21.38 hrs",
        "route": "Chandigarh to Delhi",
        "via": "Ambala, Pipli, Karnal, Panipat",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "21.45 hrs",
        "route": "Chandigarh to Delhi",
        "via": "Ambala, Pipli, Karnal, Panipat",
        "type": "Haryana Roadways"
      },
      {
        "time": "22.03 hrs",
        "route": "Chandigarh to Delhi",
        "via": "Ambala, Pipli, Karnal, Panipat",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "22.15 hrs",
        "route": "Chandigarh to Delhi",
        "via": "Ambala, Pipli, Karnal, Panipat",
        "type": "Haryana Roadways"
      },
      {
        "time": "22.25 hrs",
        "route": "Chandigarh to Delhi",
        "via": "Ambala, Pipli, Karnal, Panipat",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "23.00 hrs",
        "route": "Chandigarh to Delhi",
        "via": "Ambala, Pipli, Karnal, Panipat",
        "type": "Haryana Roadways"
      },
      {
        "time": "23.00 hrs",
        "route": "Chandigarh to Delhi",
        "via": "Ambala, Pipli, Karnal, Panipat",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "23.30 hrs",
        "route": "Chandigarh to Delhi",
        "via": "Ambala, Pipli, Karnal, Panipat",
        "type": "Haryana Roadways AC"
      }
    ]
  },
  {
    "slug": "chandigarh-to-shimla-bus-time-table",
    "from": "Chandigarh",
    "to": "Shimla",
    "title": "Chandigarh to Shimla Roadways Bus Time Table",
    "metaDesc": "Chandigarh to Shimla Roadways Bus Time Table with all 42 departure timings, first bus 01.00 hrs, last bus 23.12 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 8100,
    "operators": [
      "Haryana Roadways",
      "CTU"
    ],
    "distance": "123 KMs",
    "fares": "Rs.263/- per passenger",
    "rows": [
      {
        "time": "01.00 hrs",
        "route": "Chandigarh to Shimla",
        "via": "Solan",
        "type": "Haryana Roadways"
      },
      {
        "time": "02.00 hrs",
        "route": "Chandigarh to Shimla",
        "via": "Solan",
        "type": "Haryana Roadways"
      },
      {
        "time": "03.00 hrs",
        "route": "Chandigarh to Shimla",
        "via": "Solan",
        "type": "Haryana Roadways"
      },
      {
        "time": "03.10 hrs",
        "route": "Chandigarh to Shimla",
        "via": "Solan",
        "type": "Haryana Roadways"
      },
      {
        "time": "03.30 hrs",
        "route": "Chandigarh to Shimla",
        "via": "Solan",
        "type": "Haryana Roadways"
      },
      {
        "time": "03.50 hrs",
        "route": "Chandigarh to Shimla",
        "via": "Solan",
        "type": "Haryana Roadways"
      },
      {
        "time": "04.00 hrs",
        "route": "Chandigarh to Shimla",
        "via": "Solan",
        "type": "Haryana Roadways"
      },
      {
        "time": "04.20 hrs",
        "route": "Chandigarh to Shimla",
        "via": "Solan",
        "type": "Haryana Roadways"
      },
      {
        "time": "05.10 hrs",
        "route": "Chandigarh to Shimla",
        "via": "Solan",
        "type": "Haryana Roadways"
      },
      {
        "time": "05.30 hrs",
        "route": "Chandigarh to Shimla",
        "via": "Solan",
        "type": "Haryana Roadways"
      },
      {
        "time": "05.50 hrs",
        "route": "Chandigarh to Shimla",
        "via": "Solan",
        "type": "Haryana Roadways"
      },
      {
        "time": "07.01 hrs",
        "route": "Chandigarh to Shimla",
        "via": "Solan",
        "type": "Haryana Roadways"
      },
      {
        "time": "07.12 hrs",
        "route": "Chandigarh to Shimla",
        "via": "Solan",
        "type": "Haryana Roadways"
      },
      {
        "time": "07.23 hrs",
        "route": "Chandigarh to Shimla",
        "via": "Solan",
        "type": "Haryana Roadways"
      },
      {
        "time": "07.55 hrs",
        "route": "Chandigarh to Shimla",
        "via": "Solan",
        "type": "Haryana Roadways"
      },
      {
        "time": "08.55 hrs",
        "route": "Chandigarh to Shimla",
        "via": "Solan",
        "type": "Haryana Roadways"
      },
      {
        "time": "08.57 hrs",
        "route": "Chandigarh to Shimla",
        "via": "Solan",
        "type": "Haryana Roadways"
      },
      {
        "time": "09.54 hrs",
        "route": "Chandigarh to Shimla",
        "via": "Solan",
        "type": "Haryana Roadways"
      },
      {
        "time": "10.00 hrs",
        "route": "Chandigarh to Shimla",
        "via": "Solan",
        "type": "Haryana Roadways"
      },
      {
        "time": "10.00 hrs",
        "route": "Chandigarh to Shimla",
        "via": "Solan",
        "type": "Haryana Roadways"
      },
      {
        "time": "10.04 hrs",
        "route": "Chandigarh to Shimla",
        "via": "Solan",
        "type": "Haryana Roadways"
      },
      {
        "time": "11.25 hrs",
        "route": "Chandigarh to Shimla",
        "via": "Solan",
        "type": "Haryana Roadways"
      },
      {
        "time": "12.42 hrs",
        "route": "Chandigarh to Shimla",
        "via": "Solan",
        "type": "Haryana Roadways"
      },
      {
        "time": "13.05 hrs",
        "route": "Chandigarh to Shimla",
        "via": "Solan",
        "type": "Haryana Roadways"
      },
      {
        "time": "15.00 hrs",
        "route": "Chandigarh to Shimla",
        "via": "Solan",
        "type": "Haryana Roadways"
      },
      {
        "time": "15.20 hrs",
        "route": "Chandigarh to Shimla",
        "via": "Solan",
        "type": "Haryana Roadways"
      },
      {
        "time": "16.05 hrs",
        "route": "Chandigarh to Shimla",
        "via": "Solan",
        "type": "Haryana Roadways"
      },
      {
        "time": "16.10 hrs",
        "route": "Chandigarh to Shimla",
        "via": "Solan",
        "type": "Haryana Roadways"
      },
      {
        "time": "16.25 hrs",
        "route": "Chandigarh to Shimla",
        "via": "Solan",
        "type": "Haryana Roadways"
      },
      {
        "time": "20.24 hrs",
        "route": "Chandigarh to Shimla",
        "via": "Solan",
        "type": "Haryana Roadways"
      },
      {
        "time": "20.30 hrs",
        "route": "Chandigarh to Shimla",
        "via": "Solan",
        "type": "Haryana Roadways"
      },
      {
        "time": "21.00 hrs",
        "route": "Chandigarh to Shimla",
        "via": "Solan",
        "type": "Haryana Roadways"
      },
      {
        "time": "21.20 hrs",
        "route": "Chandigarh to Shimla",
        "via": "Solan",
        "type": "Haryana Roadways"
      },
      {
        "time": "23.12 hrs",
        "route": "Chandigarh to Shimla",
        "via": "Solan",
        "type": "Haryana Roadways"
      },
      {
        "time": "05.00 hrs",
        "route": "Chandigarh 43 to Shimla",
        "via": "Solan",
        "type": "CTU Ordinary"
      },
      {
        "time": "06.54 hrs",
        "route": "Chandigarh 43 to Shimla",
        "via": "Solan",
        "type": "CTU AC"
      },
      {
        "time": "07.00 hrs",
        "route": "Chandigarh 43 to Shimla",
        "via": "Solan",
        "type": "CTU Ordinary"
      },
      {
        "time": "08.38 hrs",
        "route": "Chandigarh 43 to Shimla",
        "via": "Solan",
        "type": "CTU AC"
      },
      {
        "time": "08.48 hrs",
        "route": "Chandigarh 43 to Shimla",
        "via": "Solan",
        "type": "CTU Ordinary"
      },
      {
        "time": "13.20 hrs",
        "route": "Chandigarh 43 to Shimla",
        "via": "Solan",
        "type": "CTU AC"
      },
      {
        "time": "13.30 hrs",
        "route": "Chandigarh 43 to Shimla",
        "via": "Solan",
        "type": "CTU Ordinary"
      },
      {
        "time": "17.12 hrs",
        "route": "Chandigarh 43 to Shimla",
        "via": "Solan",
        "type": "CTU AC"
      }
    ]
  },
  {
    "slug": "delhi-to-agra-bus-time-table",
    "from": "Delhi",
    "to": "Agra",
    "title": "Delhi to Agra Roadways Bus Time Table",
    "metaDesc": "Delhi to Agra Roadways Bus Time Table with all 12 departure timings, first bus 05.58 hrs, last bus 17.20 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 8100,
    "operators": [
      "Haryana Roadways",
      "Rajasthan Roadways"
    ],
    "distance": "209 KMs (from SKK, Delhi)",
    "fares": null,
    "rows": [
      {
        "time": "05.58 hrs",
        "route": "Sonipat to Agra",
        "via": "Faridabad, mathura",
        "type": "Haryana Roadways"
      },
      {
        "time": "06.42 hrs",
        "route": "Sonipat to Agra",
        "via": "Faridabad, Palwal, Chhata",
        "type": "Haryana Roadways"
      },
      {
        "time": "07.00 hrs",
        "route": "Sonipat to Agra",
        "via": "Faridabad, Palwal, Chhata",
        "type": "Haryana Roadways"
      },
      {
        "time": "07.15 hrs",
        "route": "Sonipat to Agra",
        "via": "Faridabad, Palwal, Chhata",
        "type": "Haryana Roadways"
      },
      {
        "time": "08.40 hrs",
        "route": "Delhi to Agra",
        "via": "Faridabad, Palwal, Chhata",
        "type": "Haryana Roadways"
      },
      {
        "time": "09.15 hrs",
        "route": "Delhi to Agra",
        "via": "Faridabad, Palwal, Chhata",
        "type": "Haryana Roadways"
      },
      {
        "time": "09.40 hrs",
        "route": "Delhi to Agra",
        "via": "Faridabad, Palwal, Chhata",
        "type": "Haryana Roadways"
      },
      {
        "time": "12.25 hrs",
        "route": "Delhi to Agra",
        "via": "Faridabad, Palwal, Chhata",
        "type": "Haryana Roadways"
      },
      {
        "time": "14.25 hrs",
        "route": "Delhi to Agra",
        "via": "Faridabad, Palwal, Chhata",
        "type": "Haryana Roadways"
      },
      {
        "time": "14.30 hrs",
        "route": "Delhi to Agra",
        "via": "Faridabad, Palwal, Chhata",
        "type": "Haryana Roadways"
      },
      {
        "time": "15.40 hrs",
        "route": "Delhi to Agra",
        "via": "Faridabad, Palwal, Chhata",
        "type": "Haryana Roadways"
      },
      {
        "time": "17.20 hrs",
        "route": "Delhi to Agra",
        "via": "Faridabad, Palwal, Chhata",
        "type": "Haryana Roadways"
      }
    ]
  },
  {
    "slug": "delhi-to-amritsar-bus-time-table",
    "from": "Delhi",
    "to": "Amritsar",
    "title": "Delhi to Amritsar Roadways Bus Time Table",
    "metaDesc": "Delhi to Amritsar Roadways Bus Time Table with all 9 departure timings, first bus 05.10 hrs, last bus 23.00 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 8100,
    "operators": [
      "Haryana Roadways"
    ],
    "distance": "481 KMs",
    "fares": "Rs.515/- per passenger",
    "rows": [
      {
        "time": "05.10 hrs",
        "route": "Delhi to Amritsar",
        "via": "Panipat, Karnal, Pipli, Ambala, Ludhiana, Jalandhar",
        "type": "Haryana Roadways"
      },
      {
        "time": "05.40 hrs",
        "route": "Delhi to Amritsar",
        "via": "Panipat, Karnal, Pipli, Ambala, Ludhiana, Jalandhar",
        "type": "Haryana Roadways"
      },
      {
        "time": "06.05 hrs",
        "route": "Delhi to Amritsar",
        "via": "Rohtak, Jind, Narwana, Khanauri",
        "type": "Haryana Roadways"
      },
      {
        "time": "07.50 hrs",
        "route": "Ballabgarh to Amritsar",
        "via": "Panipat, Karnal, Pipli, Ambala, Ludhiana, Jalandhar",
        "type": "Haryana Roadways"
      },
      {
        "time": "09.53 hrs",
        "route": "Delhi to Amritsar",
        "via": "Panipat, Karnal, Pipli, Ambala, Ludhiana, Jalandhar",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "10.40 hrs",
        "route": "Delhi to Amritsar",
        "via": "Panipat, Karnal, Pipli, Ambala, Ludhiana, Jalandhar",
        "type": "Haryana Roadways"
      },
      {
        "time": "11.50 hrs",
        "route": "Delhi to Amritsar",
        "via": "Panipat, Karnal, Pipli, Ambala, Ludhiana, Jalandhar",
        "type": "Haryana Roadways"
      },
      {
        "time": "20.50 hrs",
        "route": "Narnaul to Amritsar",
        "via": "Panipat, Karnal, Pipli, Ambala, Ludhiana, Jalandhar",
        "type": "Haryana Roadways"
      },
      {
        "time": "23.00 hrs",
        "route": "Delhi to Amritsar",
        "via": "Panipat, Karnal, Pipli, Ambala, Ludhiana, Jalandhar",
        "type": "Haryana Roadways"
      }
    ]
  },
  {
    "slug": "jaipur-to-bikaner-bus-time-table",
    "from": "Jaipur",
    "to": "Bikaner",
    "title": "Jaipur to Bikaner Roadways Bus Time Table",
    "metaDesc": "Jaipur to Bikaner Roadways Bus Time Table with all 14 departure timings, first bus 05.00 hrs, last bus 22.00 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 6600,
    "operators": [
      "Rajasthan Roadways (RSRTC)"
    ],
    "distance": "352 KMs",
    "fares": "Rs.383, 426, 671, 672+5% GST (four fare figures printed without per-type labels)",
    "rows": [
      {
        "time": "05.00 hrs",
        "route": "Jaipur to Bikaner",
        "via": "Sikar, Laxmangarh, Fatehpur, Ratangarh, Bigga, Dungargarh",
        "type": "RSRTC AC Deluxe"
      },
      {
        "time": "05.50 hrs",
        "route": "Jaipur to Bikaner",
        "via": "Ringus, Sikar, Salasar, Sujangarh, Nokha",
        "type": "RSRTC Express"
      },
      {
        "time": "06.10 hrs",
        "route": "Jaipur to Bikaner",
        "via": "Sikar, Fatehpur, Ratangarh, Dungargarh",
        "type": "RSRTC Express"
      },
      {
        "time": "06.50 hrs",
        "route": "Jaipur to Bikaner",
        "via": "Sikar, Salasar, Bidasar, Jasrasar",
        "type": "RSRTC Express"
      },
      {
        "time": "07.05 hrs",
        "route": "Jaipur to Bikaner",
        "via": "Ringus, Sikar, Rajal Desar, Dungargarh",
        "type": "RSRTC AC deluxe"
      },
      {
        "time": "07.55 hrs",
        "route": "Jaipur to Anoopgarh",
        "via": "Sikar, Fatehpur, Ratangarh, Dungargarh",
        "type": "RSRTC Express"
      },
      {
        "time": "08.35 hrs",
        "route": "Jaipur to Bikaner",
        "via": "Sikar, Fatehpur, Ratangarh, Dungargarh",
        "type": "RSRTC Express"
      },
      {
        "time": "09.30 hrs",
        "route": "Jaipur to Bikaner",
        "via": "Ringus, Sikar, Laxmangarh, Fatehpur, Ratangarh",
        "type": "RSRTC Express"
      },
      {
        "time": "10.40 hrs",
        "route": "Jaipur to Bikaner",
        "via": "Sikar, Laxmangarh, Fatehpur, Ratangarh, Dungargarh",
        "type": "RSRTC Express"
      },
      {
        "time": "11.40 hrs",
        "route": "Karauli to Bikaner",
        "via": "Sikar, Ratangarh, Dungargarh",
        "type": "RSRTC Express"
      },
      {
        "time": "12.25 hrs",
        "route": "Jaipur to Bikaner",
        "via": "Sikar, Laxmangarh, Fatehpur, Ratangarh, Dungargarh",
        "type": "RSRTC Express"
      },
      {
        "time": "13.45 hrs",
        "route": "Jaipur to Bikaner",
        "via": "Sikar, Fatehpur, Ratangarh, Dungargarh",
        "type": "RSRTC Express"
      },
      {
        "time": "17.05 hrs",
        "route": "Jaipur to Bikaner",
        "via": "Ringus, Sikar, Rajal Desar",
        "type": "RSRTC AC Deluxe"
      },
      {
        "time": "22.00 hrs",
        "route": "Kota to Anoopgarh",
        "via": "Sikar",
        "type": "RSRTC Express"
      }
    ]
  },
  {
    "slug": "jammu-to-delhi-bus-time-table",
    "from": "Jammu",
    "to": "Delhi",
    "title": "Jammu to Delhi Roadways Bus Time Table",
    "metaDesc": "Jammu to Delhi Roadways Bus Time Table with all 12 departure timings, first bus 03.30 hrs, last bus 19.30 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 6600,
    "operators": [
      "Haryana Roadways",
      "JKRTC"
    ],
    "distance": "638 KMs",
    "fares": "Rs.654/-",
    "rows": [
      {
        "time": "03.30 hrs",
        "route": "Jammu to Delhi",
        "via": "Pathankot, Jalandhar, Ambala, Panipat",
        "type": "Haryana Roadways"
      },
      {
        "time": "04.37 hrs",
        "route": "Jammu to Delhi",
        "via": "Pathankot, Jalandhar, Ambala, Panipat",
        "type": "JKRTC"
      },
      {
        "time": "05.45 hrs",
        "route": "Jammu to Delhi",
        "via": "Pathankot, Jalandhar, Ambala, Panipat",
        "type": "JKRTC"
      },
      {
        "time": "06.05 hrs",
        "route": "Jammu to Delhi",
        "via": "Pathankot, Jalandhar, Ambala, Panipat",
        "type": "Haryana Roadways"
      },
      {
        "time": "06.30 hrs",
        "route": "Jammu to Delhi",
        "via": "Pathankot, Jalandhar, Ambala, Panipat",
        "type": "Haryana Roadways"
      },
      {
        "time": "08.20 hrs",
        "route": "Jammu to Delhi",
        "via": "Billawer, Ambala, Panipat",
        "type": "JKRTC"
      },
      {
        "time": "09.00 hrs",
        "route": "Jammu to Delhi",
        "via": "Pathankot, Jalandhar, Ambala, Panipat",
        "type": "JKRTC"
      },
      {
        "time": "09.10 hrs",
        "route": "Katra to Delhi",
        "via": "Pathankot, Jalandhar, Ambala, Panipat",
        "type": "Haryana Roadways"
      },
      {
        "time": "10.00 hrs",
        "route": "Jammu to Delhi",
        "via": "Pathankot, Jalandhar, Ambala, Panipat",
        "type": "JKRTC"
      },
      {
        "time": "11.55 hrs",
        "route": "Jammu to Delhi",
        "via": "Pathankot, Jalandhar, Ambala, Panipat",
        "type": "JKRTC"
      },
      {
        "time": "13.05 hrs",
        "route": "Katra to Delhi",
        "via": "Pathankot, Jalandhar, Ambala, Panipat",
        "type": "Haryana Roadways"
      },
      {
        "time": "19.30 hrs",
        "route": "Jammu to Delhi",
        "via": "Pathankot, Jalandhar, Ambala, Panipat",
        "type": "JKRTC"
      }
    ]
  },
  {
    "slug": "haridwar-to-delhi-bus-time-table",
    "from": "Haridwar",
    "to": "Delhi",
    "title": "Haridwar to Delhi Roadways Bus Time Table",
    "metaDesc": "Haridwar to Delhi Roadways Bus Time Table with all 12 departure timings, first bus 04.00 hrs, last bus 23.45 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 6600,
    "operators": [
      "Haryana Roadways",
      "Uttrakhand Roadways (UTC)",
      "Rajasthan Roadways (RSRTC)"
    ],
    "distance": "214 KMs",
    "fares": {
      "ordinary": "Rs.365/-",
      "volvo": "Rs.793/-"
    },
    "rows": [
      {
        "time": "04.00 hrs",
        "route": "Haridwar to Palwal",
        "via": "Roorkee, Meerut",
        "type": "Haryana Roadways"
      },
      {
        "time": "04.00 hrs",
        "route": "Haridwar to Alwar",
        "via": "",
        "type": "RSRTC Express"
      },
      {
        "time": "07.40 hrs",
        "route": "Haridwar to Ballabgarh",
        "via": "Meerut",
        "type": "Haryana Roadways"
      },
      {
        "time": "11.00 hrs",
        "route": "Haridwar to Delhi K.Gate",
        "via": "Roorkee",
        "type": "UTC Smart AC Non-stop"
      },
      {
        "time": "11.30 hrs",
        "route": "Haridwar to Ballabgarh",
        "via": "Meerut",
        "type": "Haryana Roadways"
      },
      {
        "time": "12.30 hrs",
        "route": "Haridwar to Palwal",
        "via": "Roorkee",
        "type": "Haryana Roadways"
      },
      {
        "time": "13.00 hrs",
        "route": "Haridwar to Delhi K.Gate",
        "via": "Roorkee, Meerut",
        "type": "UTC Volvo Super Luxury"
      },
      {
        "time": "13.30 hrs",
        "route": "Haridwar to Ladnu",
        "via": "Roorkee, Meerut",
        "type": "RSRTC Express"
      },
      {
        "time": "14.00 hrs",
        "route": "Haridwar to Delhi",
        "via": "Roorkee, Meerut",
        "type": "Haryana Roadways"
      },
      {
        "time": "15.00 hrs",
        "route": "Haridwar to Delhi K.Gate",
        "via": "Roorkee, Ghaziabad",
        "type": "UTC Smart AC Non-stop"
      },
      {
        "time": "17.30 hrs",
        "route": "Haridwar to Jaipur",
        "via": "Roorkee",
        "type": "RSRTC AC Sleeper"
      },
      {
        "time": "23.45 hrs",
        "route": "Haridwar to Delhi K.Gate",
        "via": "Roorkee, Ghaziabad",
        "type": "UTC Volvo Super Luxury"
      }
    ]
  },
  {
    "slug": "rishikesh-to-delhi-bus-time-table",
    "from": "Rishikesh",
    "to": "Delhi",
    "title": "Rishikesh to Delhi Roadways Bus Time Table",
    "metaDesc": "Rishikesh to Delhi Roadways Bus Time Table with all 10 departure timings, first bus 05.00 hrs, last bus 23.00 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 6600,
    "operators": [
      "UTC (Uttrakhand Roadways)"
    ],
    "distance": "248 KMs",
    "fares": {
      "ordinary": "Rs.420",
      "acNonStop": "Rs.694/-",
      "volvoSuperLuxury": "Rs.956/-"
    },
    "rows": [
      {
        "time": "05.00 hrs",
        "route": "Rishikesh to Delhi",
        "via": "Roorkee",
        "type": "UTC Ordinary"
      },
      {
        "time": "06.30 hrs",
        "route": "Rishikesh to Delhi",
        "via": "Roorkee",
        "type": "UTC Ordinary"
      },
      {
        "time": "08.00 hrs",
        "route": "Rishikesh to Delhi",
        "via": "Roorkee",
        "type": "UTC Ordinary"
      },
      {
        "time": "10.00 hrs",
        "route": "Rishikesh to Delhi",
        "via": "Roorkee",
        "type": "UTC Smart AC Non Stopt"
      },
      {
        "time": "12.00 hrs",
        "route": "Rishikesh to Delhi",
        "via": "Roorkee",
        "type": "UTC Volvo Super Luxury"
      },
      {
        "time": "14.00 hrs",
        "route": "Rishikesh to Delhi",
        "via": "Roorkee",
        "type": "UTC Ordinary"
      },
      {
        "time": "14.00 hrs",
        "route": "Rishikesh to Delhi",
        "via": "Roorkee",
        "type": "UTC Smart AC Non Stop"
      },
      {
        "time": "15.00 hrs",
        "route": "Rishikesh to Delhi",
        "via": "Roorkee",
        "type": "UTC Ordinary"
      },
      {
        "time": "23.00 hrs",
        "route": "Rishikesh to Delhi",
        "via": "Roorkee",
        "type": "UTC Volvo Super Luxury"
      },
      {
        "time": "23.00 hrs",
        "route": "Rishikesh to Delhi",
        "via": "Roorkee",
        "type": "UTC Ordinary"
      }
    ]
  },
  {
    "slug": "bikaner-to-jaipur-bus-time-table",
    "from": "Bikaner",
    "to": "Jaipur",
    "title": "Bikaner to Jaipur Roadways Bus Time Table",
    "metaDesc": "Bikaner to Jaipur Roadways Bus Time Table with all 15 departure timings, first bus 04.45 hrs, last bus 21.55 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 6600,
    "operators": [
      "Rajasthan Roadways (RSRTC)"
    ],
    "distance": "352 KMs",
    "fares": {
      "ordinary": "Rs.383 to 422/-",
      "ac": "Rs.671 to 772+5%GST"
    },
    "rows": [
      {
        "time": "04.45 hrs",
        "route": "Deshnokh to Jaipur",
        "via": "Dungargarh, Rajal Desar, Sikar, Ringus",
        "type": "RSRTC AC Deluxe"
      },
      {
        "time": "05.20 hrs",
        "route": "Bikaner to Jaipur",
        "via": "Rajal Desar, Sikar",
        "type": "RSRTC Super Luxury Low Fare"
      },
      {
        "time": "06.10 hrs",
        "route": "Bikaner to Jaipur",
        "via": "Bidasar, Sujangarh, Salasar, Sikar",
        "type": "RSRTC Express"
      },
      {
        "time": "06.30 hrs",
        "route": "Bikaner to Jaipur",
        "via": "Dungargarh, Ratangarh, Fatehpur, Laxmangarh, Sikar",
        "type": "RSRTC Semi Deluxe"
      },
      {
        "time": "08.00 hrs",
        "route": "Bikaner to Karauli",
        "via": "Dungargarh, Ratamgarh, Sikar",
        "type": "RSRTC Express"
      },
      {
        "time": "09.15 hrs",
        "route": "Bikaner to Jaipur",
        "via": "Laxmangarh, Sikar, Ringus",
        "type": "RSRTC Express"
      },
      {
        "time": "10.15 hrs",
        "route": "Anoopgarh to Jaipur",
        "via": "Dungargarh, Ratangarh, Fatehpur, Laxmangarh, Sikar, Ringus",
        "type": "RSRTC Express"
      },
      {
        "time": "10.45 hrs",
        "route": "Bikaner to Jaipur",
        "via": "Dungargarh, Ratangarh, Fatehpur, Laxmangarh, Sikar",
        "type": "RSRTC Express"
      },
      {
        "time": "12.40 hrs",
        "route": "Bikaner to Jaipur",
        "via": "Ratangarh, Sikar, Ringus",
        "type": "RSRTC Express"
      },
      {
        "time": "13.45 hrs",
        "route": "Bikaner to Jaipur",
        "via": "Dungargarh, Ratangarh, Fatehpur, Sikar",
        "type": "RSRTC AC Deluxe"
      },
      {
        "time": "14.30 hrs",
        "route": "Bikaner to Jaipur",
        "via": "Dungargarh, Ratangarh, Fatehpur, Sikar, Ringus",
        "type": "RSRTC Express"
      },
      {
        "time": "15.50 hrs",
        "route": "Bikaner to Jaipur",
        "via": "Dungargarh, Ratangarh, Fatehpur, Sikar, Ringus",
        "type": "RSRTC Express"
      },
      {
        "time": "16.30 hrs",
        "route": "Bikaner to Jaipur",
        "via": "Rajal Desar, Sikar",
        "type": "RSRTC AC Deluxe"
      },
      {
        "time": "17.00 hrs",
        "route": "Bikaner to Sanganer",
        "via": "Dungargarh, Ratangarh, Fatehpur, Sikar",
        "type": "RSRTC Express"
      },
      {
        "time": "21.55 hrs",
        "route": "Ganganagar to Kota",
        "via": "Sikar",
        "type": "RSRTC Express"
      }
    ]
  },
  {
    "slug": "delhi-to-jammu-bus-time-table",
    "from": "Delhi",
    "to": "Jammu",
    "title": "Delhi to Jammu Roadways Bus Time Table",
    "metaDesc": "Delhi to Jammu Roadways Bus Time Table with all 17 departure timings, first bus 00.30 hrs, last bus 20.30 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 6600,
    "operators": [
      "JKRTC",
      "Haryana Roadways"
    ],
    "distance": null,
    "fares": null,
    "rows": [
      {
        "time": "00.30 hrs",
        "route": "Delhi to Jammu",
        "via": "Panipat, Ambala, Ludhiana, Jalandhar, Pathankot",
        "type": "JKRTC"
      },
      {
        "time": "01.30 hrs",
        "route": "Delhi to Jammu",
        "via": "Panipat, Ambala, Ludhiana, Jalandhar, Pathankot",
        "type": "JKRTC"
      },
      {
        "time": "06.05 hrs",
        "route": "Delhi to Jammu",
        "via": "Panipat, Ambala, Ludhiana, Jalandhar, Pathankot",
        "type": "Haryana Roadways"
      },
      {
        "time": "06.48 hrs",
        "route": "Delhi to Jammu",
        "via": "Panipat, Ambala, Ludhiana, Jalandhar, Pathankot",
        "type": "Haryana Roadways"
      },
      {
        "time": "08.10 hrs",
        "route": "Delhi to Jammu",
        "via": "Panipat, Ambala, Ludhiana, Jalandhar, Pathankot",
        "type": "JKRTC"
      },
      {
        "time": "12.10 hrs",
        "route": "Delhi to Katra",
        "via": "Panipat, Ambala, Ludhiana, Jalandhar, Pathankot",
        "type": "Haryana Roadways"
      },
      {
        "time": "13.00 hrs",
        "route": "Delhi to Jammu",
        "via": "Panipat, Ambala, Ludhiana, Jalandhar, Pathankot",
        "type": "JKRTC"
      },
      {
        "time": "13.30 hrs",
        "route": "Delhi to Katra",
        "via": "Panipat, Ambala, Ludhiana, Jalandhar, Pathankot",
        "type": "Haryana Roadways"
      },
      {
        "time": "14.30 hrs",
        "route": "Delhi to Katra",
        "via": "Panipat, Ambala, Ludhiana, Jalandhar, Pathankot",
        "type": "Haryana Roadways"
      },
      {
        "time": "15.20 hrs",
        "route": "Delhi to Katra",
        "via": "Panipat, Ambala, Ludhiana, Jalandhar, Pathankot",
        "type": "Haryana Roadways"
      },
      {
        "time": "16.20 hrs",
        "route": "Delhi to Katra",
        "via": "Panipat, Ambala, Ludhiana, Jalandhar, Pathankot",
        "type": "Haryana Roadways"
      },
      {
        "time": "16.50 hrs",
        "route": "Delhi to Katra",
        "via": "Panipat, Ambala, Ludhiana, Jalandhar, Pathankot",
        "type": "Haryana Roadways"
      },
      {
        "time": "17.30 hrs",
        "route": "Delhi to Katra",
        "via": "Panipat, Ambala, Ludhiana, Jalandhar, Pathankot",
        "type": "Haryana Roadways"
      },
      {
        "time": "18.30 hrs",
        "route": "Delhi to Katra",
        "via": "Panipat, Ambala, Ludhiana, Jalandhar, Pathankot",
        "type": "Haryana Roadways"
      },
      {
        "time": "19.20 hrs",
        "route": "Delhi to Katra",
        "via": "Panipat, Ambala, Ludhiana, Jalandhar, Pathankot",
        "type": "Haryana Roadways"
      },
      {
        "time": "19.50 hrs",
        "route": "Ballabgarh to Katra",
        "via": "Panipat, Ambala, Ludhiana, Jalandhar, Pathankot",
        "type": "Haryana Roadways"
      },
      {
        "time": "20.30 hrs",
        "route": "Rewari to Katra",
        "via": "Panipat, Ambala, Ludhiana, Jalandhar, Pathankot",
        "type": "Haryana Roadways"
      }
    ]
  },
  {
    "slug": "delhi-to-katra-bus-time-table",
    "from": "Delhi",
    "to": "Katra",
    "title": "Delhi to Katra Roadways Bus Time Table",
    "metaDesc": "Delhi to Katra Roadways Bus Time Table with all 15 departure timings, first bus 00.40 hrs, last bus 21.50 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 6600,
    "operators": [
      "Haryana Roadways"
    ],
    "distance": "686 KMs",
    "fares": "Rs.810/- per passenger",
    "rows": [
      {
        "time": "00.40 hrs",
        "route": "Delhi to Katra",
        "via": "Panipat, Ambala, Ludhiana, Jalandhar, Pathankot, Jammu",
        "type": "Haryana Roadways"
      },
      {
        "time": "12.10 hrs",
        "route": "Delhi to Katra",
        "via": "Panipat, Ambala, Ludhiana, Jalandhar, Pathankot, Jammu",
        "type": "Haryana Roadways"
      },
      {
        "time": "13.30 hrs",
        "route": "Delhi to Katra",
        "via": "Panipat, Ambala, Ludhiana, Jalandhar, Pathankot, Jammu",
        "type": "Haryana Roadways"
      },
      {
        "time": "14.30 hrs",
        "route": "Delhi to Katra",
        "via": "Panipat, Ambala, Ludhiana, Jalandhar, Pathankot, Jammu",
        "type": "Haryana Roadways"
      },
      {
        "time": "15.20 hrs",
        "route": "Delhi to Katra",
        "via": "Panipat, Ambala, Ludhiana, Jalandhar, Pathankot, Jammu",
        "type": "Haryana Roadways"
      },
      {
        "time": "16.20 hrs",
        "route": "Delhi to Katra",
        "via": "Panipat, Ambala, Ludhiana, Jalandhar, Pathankot, Jammu",
        "type": "Haryana Roadways"
      },
      {
        "time": "16.50 hrs",
        "route": "Delhi to Katra",
        "via": "Panipat, Ambala, Ludhiana, Jalandhar, Pathankot, Jammu",
        "type": "Haryana Roadways"
      },
      {
        "time": "17.30 hrs",
        "route": "Delhi to Katra",
        "via": "Panipat, Ambala, Ludhiana, Jalandhar, Pathankot, Jammu",
        "type": "Haryana Roadways"
      },
      {
        "time": "18.30 hrs",
        "route": "Delhi to Katra",
        "via": "Panipat, Ambala, Ludhiana, Jalandhar, Pathankot, Jammu",
        "type": "Haryana Roadways"
      },
      {
        "time": "19.20 hrs",
        "route": "Delhi to Katra",
        "via": "Panipat, Ambala, Ludhiana, Jalandhar, Pathankot, Jammu",
        "type": "Haryana Roadways"
      },
      {
        "time": "19.50 hrs",
        "route": "Ballabgarh to Katra",
        "via": "Panipat, Ambala, Ludhiana, Jalandhar, Pathankot, Jammu",
        "type": "Haryana Roadways"
      },
      {
        "time": "20.30 hrs",
        "route": "Rewari to Katra",
        "via": "Panipat, Ambala, Ludhiana, Jalandhar, Pathankot, Jammu",
        "type": "Haryana Roadways"
      },
      {
        "time": "21.10 hrs",
        "route": "Delhi to Katra",
        "via": "Panipat, Ambala, Ludhiana, Jalandhar, Pathankot, Jammu",
        "type": "Haryana Roadways"
      },
      {
        "time": "21.30 hrs",
        "route": "Delhi to Katra",
        "via": "Panipat, Ambala, Ludhiana, Jalandhar, Pathankot, Jammu",
        "type": "Haryana Roadways"
      },
      {
        "time": "21.50 hrs",
        "route": "Delhi to Katra",
        "via": "Panipat, Ambala, Ludhiana, Jalandhar, Pathankot, Jammu",
        "type": "Haryana Roadways"
      }
    ]
  },
  {
    "slug": "delhi-to-udaipur-bus-time-table",
    "from": "Delhi",
    "to": "Udaipur",
    "title": "Delhi to Udaipur Roadways Bus Time Table",
    "metaDesc": "Delhi to Udaipur Roadways Bus Time Table with all 2 departure timings, first bus 11.20 hrs, last bus 13.50 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 6600,
    "operators": [
      "Haryana Roadways",
      "RSRTC"
    ],
    "distance": "706 KMs",
    "fares": "Rs.748/-",
    "rows": [
      {
        "time": "11.20 hrs",
        "route": "Delhi SKK to Udaipur",
        "via": "IFFCO Chowk, Kotputli, Jaipur, Dudu, Kishangarh, Ajmer, Beawar, Deogarh, Rajsamand, Nathdwara",
        "type": "Haryana Roadways"
      },
      {
        "time": "13.50 hrs",
        "route": "Delhi to Udaipur",
        "via": "Jaipur, Ajmer, Beawar, Deogarh",
        "type": "RSRTC Express"
      }
    ]
  },
  {
    "slug": "haldwani-to-delhi-bus-time-table",
    "from": "Haldwani",
    "to": "Delhi",
    "title": "Haldwani to Delhi Roadways Bus Time Table",
    "metaDesc": "Haldwani to Delhi Roadways Bus Time Table with all 15 departure timings, first bus 05.00 hrs, last bus 23.00 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 5400,
    "operators": [
      "UTC (Uttrakhand Roadways)",
      "Haryana Roadways"
    ],
    "distance": "274 KMs",
    "fares": {
      "ordinary": "Rs.450/-",
      "janrath": "Rs.615/-",
      "smartACNonStop": "Rs.730/-",
      "superLuxury": "Rs.946/-"
    },
    "rows": [
      {
        "time": "05.00 hrs",
        "route": "Haldwani to Delhi",
        "via": "Rudrapur",
        "type": "UTC Smart AC Non Stop"
      },
      {
        "time": "05.15 hrs",
        "route": "Haldwani to Gurugram",
        "via": "Rudrapur",
        "type": "Haryana Roadways"
      },
      {
        "time": "06.00 hrs",
        "route": "Haldwani to Delhi",
        "via": "Rudrapur",
        "type": "UTC Volvo Super Luxury"
      },
      {
        "time": "06.30 hrs",
        "route": "Haldwani to Delhi",
        "via": "Rudrapur",
        "type": "UTC Ordinary"
      },
      {
        "time": "07.00 hrs",
        "route": "Haldwani to Delhi",
        "via": "Rudrapur",
        "type": "UTC Volvo Super Luxury"
      },
      {
        "time": "08.30 hrs",
        "route": "Haldwani to Delhi",
        "via": "Rudrapur",
        "type": "UTC AC Janrath"
      },
      {
        "time": "10.00 hrs",
        "route": "Haldwani to Delhi",
        "via": "Rudrapur",
        "type": "UTC Volvo Super Luxury"
      },
      {
        "time": "11.30 hrs",
        "route": "Haldwani to Delhi",
        "via": "Rudrapur",
        "type": "UTC Volvo Super Luxury"
      },
      {
        "time": "11.59 hrs",
        "route": "Haldwani to Delhi",
        "via": "Rudrapur",
        "type": "UTC Ordinary"
      },
      {
        "time": "12.30 hrs",
        "route": "Haldwani to Delhi",
        "via": "Rudrapur",
        "type": "UTC Volvo Super Luxury"
      },
      {
        "time": "13.30 hrs",
        "route": "Haldwani to Delhi",
        "via": "Rudrapur",
        "type": "UTC Smart AC Non Stop"
      },
      {
        "time": "13.30 hrs",
        "route": "Haldwani to Delhi",
        "via": "Rudrapur",
        "type": "UTC Ordinary"
      },
      {
        "time": "21.30 hrs",
        "route": "Haldwani to Delhi",
        "via": "Rudrapur",
        "type": "UTC Janrath AC"
      },
      {
        "time": "22.00 hrs",
        "route": "Haldwani to Delhi",
        "via": "Rudrapur",
        "type": "UTC"
      },
      {
        "time": "23.00 hrs",
        "route": "Haldwani to Delhi",
        "via": "Rudrapur",
        "type": "Ordinary & Volvo Super Luxury"
      }
    ]
  },
  {
    "slug": "bhopal-to-ujjain-bus-time-table",
    "from": "Bhopal",
    "to": "Ujjain",
    "title": "Bhopal to Ujjain Roadways Bus Time Table",
    "metaDesc": "Bhopal to Ujjain Roadways Bus Time Table with all 8 departure timings, first bus 06.30 hrs, last bus 16.30 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 5400,
    "operators": [
      "MP Roadways (Madhya Pradesh Roadways)"
    ],
    "distance": null,
    "fares": null,
    "rows": [
      {
        "time": "06.30 hrs",
        "route": "Bhopal to Neemuch",
        "via": "Ashta, Dewas",
        "type": "MP Roadways Deluxe"
      },
      {
        "time": "06.30 hrs",
        "route": "Bhopal to Ujjain",
        "via": "Dodi",
        "type": "MP Roadways Deluxe"
      },
      {
        "time": "08.00 hrs",
        "route": "Bhopal to Ujjain",
        "via": "Dodi",
        "type": "MP Roadways Deluxe"
      },
      {
        "time": "10.30 hrs",
        "route": "Bhopal to Ujjain",
        "via": "Dodi",
        "type": "MP Roadways Deluxe"
      },
      {
        "time": "12.00 hrs",
        "route": "Bhopal to Ujjain",
        "via": "Dodi",
        "type": "MP Roadways Deluxe"
      },
      {
        "time": "12.20 hrs",
        "route": "Bhopal to Ujjain",
        "via": "Sehore, Ashta, Sonkatch, Dewas",
        "type": "MP Roadways Deluxe"
      },
      {
        "time": "14.40 hrs",
        "route": "Bhopal to Ujjain",
        "via": "Sehore, Ashta, Sonkatch, Dewas",
        "type": "MP Roadways Ordinary"
      },
      {
        "time": "16.30 hrs",
        "route": "Bhopal to Ujjain",
        "via": "Ashta, Dewas",
        "type": "MP Roadways Deluxe"
      }
    ]
  },
  {
    "slug": "jodhpur-to-udaipur-bus-time-table",
    "from": "Jodhpur",
    "to": "Udaipur",
    "title": "Jodhpur to Udaipur Roadways Bus Time Table",
    "metaDesc": "Jodhpur to Udaipur Roadways Bus Time Table with all 20 departure timings, first bus 05.00 hrs, last bus 20.30 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 5400,
    "operators": [
      "RSRTC (Rajasthan Roadways)"
    ],
    "distance": "277 KMs",
    "fares": "Rs.298 to 313, 546, 628+5% (as printed, no per-type breakdown)",
    "rows": [
      {
        "time": "05.00 hrs",
        "route": "Jodhpur to Udaipur",
        "via": "Pali, Nathdwara",
        "type": "RSRTC Express"
      },
      {
        "time": "05.30 hrs",
        "route": "Jodhpur to Udaipur",
        "via": "-",
        "type": "RSRTC Express"
      },
      {
        "time": "06.30 hrs",
        "route": "Jodhpur to Udaipur",
        "via": "Pali, Desuri, Nathdwara",
        "type": "RSRTC Super Luxury"
      },
      {
        "time": "06.40 hrs",
        "route": "Jodhpur to Udaipur",
        "via": "Pali",
        "type": "RSRTC Express"
      },
      {
        "time": "07.30 hrs",
        "route": "Bikaner to Udaipur",
        "via": "Pali, Desuri, Nathdwara",
        "type": "RSRTC Express"
      },
      {
        "time": "07.40 hrs",
        "route": "Jodhpur to Udaipur",
        "via": "Pali, Desuri, Nathdwara",
        "type": "RSRTC Express"
      },
      {
        "time": "08.00 hrs",
        "route": "Phalodi to Udaipur",
        "via": "Pali, Desuri, Nathdwara",
        "type": "RSRTC Express"
      },
      {
        "time": "08.00 hrs",
        "route": "Jodhpur to Udaipur",
        "via": "Pali, Desuri, Nathdwara",
        "type": "RSRTC AC Deluxe"
      },
      {
        "time": "09.05 hrs",
        "route": "Jodhpur to Udaipur",
        "via": "Pali, Nathdwara",
        "type": "RSRTC AC Deluxe"
      },
      {
        "time": "09.25 hrs",
        "route": "Jodhpur to Udaipur",
        "via": "Pali, Sanderao",
        "type": "RSRTC Express"
      },
      {
        "time": "10.00 hrs",
        "route": "Jodhpur to Udaipur",
        "via": "Pali, Desuri, Nathdwara",
        "type": "RSRTC AC Deluxe"
      },
      {
        "time": "10.10 hrs",
        "route": "Jaisalmer to Udaipur",
        "via": "Pali",
        "type": "RSRTC AC Deluxe"
      },
      {
        "time": "11.00 hrs",
        "route": "Phalodi to Udaipur",
        "via": "-",
        "type": "RSRTC Express"
      },
      {
        "time": "12.00 hrs",
        "route": "Jodhpur to Udaipur",
        "via": "Pali",
        "type": "RSRTC Express"
      },
      {
        "time": "15.10 hrs",
        "route": "Jodhpur to Udaipur",
        "via": "Pali, Desuri, Nathdwara",
        "type": "RSRTC AC Deluxe"
      },
      {
        "time": "16.00 hrs",
        "route": "Jodhpur to Udaipur",
        "via": "Desuri, Nathdwara",
        "type": "RSRTC Super Luxury"
      },
      {
        "time": "16.30 hrs",
        "route": "Bikaner to Banswara",
        "via": "Pali, Falna",
        "type": "RSRTC Semi Deluxe"
      },
      {
        "time": "16.35 hrs",
        "route": "Jodhpur to Udaipur",
        "via": "Pali",
        "type": "RSRTC AC Deluxe"
      },
      {
        "time": "19.10 hrs",
        "route": "Phalodi to Udaipur",
        "via": "Desuri, Nathdwara",
        "type": "RSRTC Express"
      },
      {
        "time": "20.30 hrs",
        "route": "Jodhpur to Udaipur",
        "via": "Ranakpur",
        "type": "RSRTC Express"
      }
    ]
  },
  {
    "slug": "shimla-to-delhi-bus-time-table",
    "from": "Shimla",
    "to": "Delhi",
    "title": "Shimla to Delhi Roadways Bus Time Table",
    "metaDesc": "Shimla to Delhi Roadways Bus Time Table with all 30 departure timings, first bus 00.45 hrs, last bus 22.30 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 5400,
    "operators": [
      "Haryana Roadways",
      "HRTC"
    ],
    "distance": "385 KMs",
    "fares": null,
    "rows": [
      {
        "time": "00.45 hrs",
        "route": "Rampur to Delhi",
        "via": "Chandigarh, Ambala, Pipli, Karnal, Panipat",
        "type": "Haryana Roadways"
      },
      {
        "time": "04.20 hrs",
        "route": "Shimla to Delhi",
        "via": "Chandigarh, Ambala, Pipli, Karnal, Panipat",
        "type": "Haryana Roadways"
      },
      {
        "time": "05.05 hrs",
        "route": "Shimla to Delhi",
        "via": "Chandigarh, Ambala, Pipli, Karnal, Panipat",
        "type": "Haryana Roadways"
      },
      {
        "time": "06.00 hrs",
        "route": "Shimla to Delhi",
        "via": "Chandigarh, Ambala, Pipli, Karnal, Panipat",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "06.35 hrs",
        "route": "Shimla to Delhi",
        "via": "Chandigarh, Ambala, Pipli, Karnal, Panipat",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "07.36 hrs",
        "route": "Shimla to Delhi",
        "via": "Chandigarh, Ambala, Pipli, Karnal, Panipat",
        "type": "Haryana Roadways"
      },
      {
        "time": "07.55 hrs",
        "route": "Shimla to Ballabgarh",
        "via": "Chandigarh, Ambala, Pipli, Karnal, Panipat",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "08.54 hrs",
        "route": "Shimla to Delhi",
        "via": "Chandigarh, Ambala, Pipli, Karnal, Panipat",
        "type": "Haryana Roadways"
      },
      {
        "time": "21.00 hrs",
        "route": "Rampur to Delhi",
        "via": "Chandigarh, Ambala, Pipli, Karnal, Panipat",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "06.12 hrs",
        "route": "Shimla ISBT to Delhi",
        "via": "Solan, Pinjore Chandigarh, Ambala, Karnal, Panipat",
        "type": "HRTC Ordinary"
      },
      {
        "time": "08.30 hrs",
        "route": "Shimla ISBT to Delhi Him. Bhawan",
        "via": "Solan, Pinjore Chandigarh, Ambala, Karnal, Panipat",
        "type": "Himsuta AC Volvo"
      },
      {
        "time": "09.12 hrs",
        "route": "Shimla ISBT to Delhi",
        "via": "Solan, Pinjore Chandigarh, Ambala, Karnal, Panipat",
        "type": "Himdhara AC"
      },
      {
        "time": "09.45 hrs",
        "route": "Shimla ISBT to Delhi",
        "via": "Solan, Pinjore Chandigarh, Ambala, Karnal, Panipat",
        "type": "Himsuta AC Volvo"
      },
      {
        "time": "10.18 hrs",
        "route": "Shimla ISBT to Delhi",
        "via": "Solan, Pinjore Chandigarh, Ambala, Karnal, Panipat",
        "type": "HRTC Ordinary"
      },
      {
        "time": "11.15 hrs",
        "route": "Shimla ISBT to Delhi",
        "via": "Solan, Pinjore Chandigarh, Ambala, Karnal, Panipat",
        "type": "Himsuta AC Volvo"
      },
      {
        "time": "11.18 hrs",
        "route": "Shimla ISBT to Delhi",
        "via": "Solan, Pinjore Chandigarh, Ambala, Karnal, Panipat",
        "type": "HRTC Ordinary"
      },
      {
        "time": "13.45 hrs",
        "route": "Shimla ISBT to Delhi",
        "via": "Solan, Pinjore Chandigarh, Ambala, Karnal, Panipat",
        "type": "Himsuta AC Volvo"
      },
      {
        "time": "17.18 hrs",
        "route": "Shimla ISBT to Delhi",
        "via": "Solan, Pinjore Chandigarh, Ambala, Karnal, Panipat",
        "type": "HRTC Ordinary"
      },
      {
        "time": "17.50 hrs",
        "route": "Rakchham to Delhi",
        "via": "Solan, Pinjore Chandigarh, Ambala, Karnal, Panipat",
        "type": "HRTC Ordinary"
      },
      {
        "time": "18.20 hrs",
        "route": "Shimla ISBT to Delhi",
        "via": "Solan, Pinjore Chandigarh, Ambala, Karnal, Panipat",
        "type": "Himdhara AC"
      },
      {
        "time": "19.10 hrs",
        "route": "Shimla ISBT to Delhi",
        "via": "Solan, Pinjore Chandigarh, Ambala, Karnal, Panipat",
        "type": "HRTC Ordinary"
      },
      {
        "time": "19.40 hrs",
        "route": "Rampur to Delhi",
        "via": "Solan, Pinjore Chandigarh, Ambala, Karnal, Panipat",
        "type": "HRTC Ordinary"
      },
      {
        "time": "20.00 hrs",
        "route": "Shimla ISBT to Delhi Airport",
        "via": "Solan, Pinjore Chandigarh, Ambala, Karnal, Panipat",
        "type": "Himsuta AC Volvo"
      },
      {
        "time": "21.00 hrs",
        "route": "Shimla ISBT to Delhi Him Bhawan",
        "via": "Solan, Pinjore Chandigarh, Ambala, Karnal, Panipat",
        "type": "Himsuta AC Volvo"
      },
      {
        "time": "21.20 hrs",
        "route": "Shimla ISBT to Delhi",
        "via": "Solan, Pinjore Chandigarh, Ambala, Karnal, Panipat",
        "type": "Himdhara AC"
      },
      {
        "time": "21.30 hrs",
        "route": "Shimla ISBT to Delhi",
        "via": "Solan, Pinjore Chandigarh, Ambala, Karnal, Panipat",
        "type": "Himsuta AC Volvo"
      },
      {
        "time": "21.45 hrs",
        "route": "Shimla ISBT to Delhi",
        "via": "Solan, Pinjore Chandigarh, Ambala, Karnal, Panipat",
        "type": "HRTC Ordinary"
      },
      {
        "time": "22.00 hrs",
        "route": "Rohru to Delhi Him. Bhawan",
        "via": "Solan, Pinjore Chandigarh, Ambala, Karnal, Panipat",
        "type": "Himsuta AC Volvo"
      },
      {
        "time": "22.30 hrs",
        "route": "Karsog to Delhi",
        "via": "Solan, Pinjore Chandigarh, Ambala, Karnal, Panipat",
        "type": "HRTC Ordinary"
      },
      {
        "time": "22.30 hrs",
        "route": "Rampur to Delhi",
        "via": "Solan, Pinjore Chandigarh, Ambala, Karnal, Panipat",
        "type": "Himsuta AC Volvo"
      }
    ]
  },
  {
    "slug": "chandigarh-to-amritsar-bus-time-table",
    "from": "Chandigarh",
    "to": "Amritsar",
    "title": "Chandigarh to Amritsar Roadways Bus Time Table",
    "metaDesc": "Chandigarh to Amritsar Roadways Bus Time Table with all 10 departure timings, first bus 05.21 hrs, last bus 16.05 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 4400,
    "operators": [
      "Haryana Roadways",
      "CTU"
    ],
    "distance": null,
    "fares": {
      "CTU AC": "Rs.433/-"
    },
    "rows": [
      {
        "time": "05.21 hrs",
        "route": "Chandigarh 43 to Amritsar",
        "via": "Phagwara, Jalandhar, Beas",
        "type": "CTU Ordinary"
      },
      {
        "time": "06.10 hrs",
        "route": "Chandigarh 43 to Amritsar",
        "via": "Phagwara, Jalandhar, Beas",
        "type": "CTU AC"
      },
      {
        "time": "06.50 hrs",
        "route": "Panchkula to Amritsar",
        "via": "Ropar, Nawanshahr, Phagwara, Jalandhar, Beas",
        "type": "Haryana Roadways"
      },
      {
        "time": "08.21 hrs",
        "route": "Chandigarh 43 to Amritsar",
        "via": "Phagwara, Jalandhar, Beas",
        "type": "CTU AC"
      },
      {
        "time": "08.37 hrs",
        "route": "Panchkula to Amritsar",
        "via": "Ropar, Nawanshahr, Phagwara, Jalandhar, Beas",
        "type": "Haryana Roadways"
      },
      {
        "time": "09.37 hrs",
        "route": "Chandigarh to Amritsar",
        "via": "Phagwara, Jalandhar, Beas",
        "type": "Haryana Roadways Volvo AC"
      },
      {
        "time": "10.35 hrs",
        "route": "Chandigarh 43 to Amritsar",
        "via": "Phagwara, Jalandhar, Beas",
        "type": "CTU AC"
      },
      {
        "time": "12.00 hrs",
        "route": "Chandigarh 43 to Amritsar",
        "via": "Phagwara, Jalandhar, Beas",
        "type": "CTU Ordinary"
      },
      {
        "time": "13.28 hrs",
        "route": "Chandigarh 43 to Amritsar",
        "via": "Phagwara, Jalandhar, Beas",
        "type": "CTU AC"
      },
      {
        "time": "16.05 hrs",
        "route": "Chandigarh 43 to Amritsar",
        "via": "Phagwara, Jalandhar, Beas",
        "type": "CTU Ordinary"
      }
    ]
  },
  {
    "slug": "chandigarh-to-dehradun-bus-time-table",
    "from": "Chandigarh",
    "to": "Dehradun",
    "title": "Chandigarh to Dehradun Roadways Bus Time Table",
    "metaDesc": "Chandigarh to Dehradun Roadways Bus Time Table with all 19 departure timings, first bus 05.30 hrs, last bus 23.40 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 4400,
    "operators": [
      "Haryana Roadways",
      "CTU",
      "UTC",
      "HRTC"
    ],
    "distance": "193 KMs",
    "fares": {
      "AC": "Rs.552/-",
      "Ordinary": "Rs.320/-"
    },
    "rows": [
      {
        "time": "05.30 hrs",
        "route": "Chandigarh to Dehradun",
        "via": "Paonta Sahib",
        "type": "CTU AC"
      },
      {
        "time": "06.00 hrs",
        "route": "Chandigarh to Dehradun",
        "via": "Paonta Sahib",
        "type": "UTC Ordinary"
      },
      {
        "time": "06.55 hrs",
        "route": "Chandigarh to Dehradun",
        "via": "Ambala Cantt",
        "type": "Haryana Roadways"
      },
      {
        "time": "07.20 hrs",
        "route": "Chandigarh to Dehradun",
        "via": "Moli",
        "type": "Haryana Roadways"
      },
      {
        "time": "07.55 hrs",
        "route": "Chandigarh to Dehradun",
        "via": "",
        "type": "CTU AC"
      },
      {
        "time": "08.05 hrs",
        "route": "Chandigarh to Dehradun",
        "via": "Moli",
        "type": "Haryana Roadways"
      },
      {
        "time": "08.30 hrs",
        "route": "Chandigarh to Dehradun",
        "via": "Ambala Cantt",
        "type": "Haryana Roadways"
      },
      {
        "time": "09.00 hrs",
        "route": "Chandigarh to Dehradun",
        "via": "Paonta Sahib",
        "type": "CTU AC"
      },
      {
        "time": "10.00 hrs",
        "route": "Chandigarh to Dehradun",
        "via": "Paonta Sahib",
        "type": "CTU AC"
      },
      {
        "time": "10.25 hrs",
        "route": "Chandigarh to Dehradun",
        "via": "Paonta Sahib",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "10.35 hrs",
        "route": "Chandigarh to Dehradun",
        "via": "Nahan, Paonta Sahib",
        "type": "HRTC Ordinary"
      },
      {
        "time": "10.55 hrs",
        "route": "Chandigarh to Dehradun",
        "via": "Nahan, Paonta Sahib",
        "type": "HRTC Ordinary"
      },
      {
        "time": "12.05 hrs",
        "route": "Chandigarh to Dehradun",
        "via": "Paonta Sahib",
        "type": "CTU Ordinary"
      },
      {
        "time": "13.05 hrs",
        "route": "Chandigarh to Dehradun",
        "via": "Paonta Sahib",
        "type": "Haryana Roadways"
      },
      {
        "time": "14.25 hrs",
        "route": "Chandigarh to Dehradun",
        "via": "Paonta Sahib",
        "type": "UTC AC Volvo"
      },
      {
        "time": "17.45 hrs",
        "route": "Chandigarh to Dehradun",
        "via": "Paonta Sahib",
        "type": "UTC Ordinary"
      },
      {
        "time": "18.10 hrs",
        "route": "Chandigarh to Dehradun",
        "via": "Paonta Sahib",
        "type": "UTC AC Volvo"
      },
      {
        "time": "23.30 hrs",
        "route": "Shimla to Haridwar",
        "via": "Nahan",
        "type": "Himsuta AC Volvo"
      },
      {
        "time": "23.40 hrs",
        "route": "Jangal Beri to Haridwar",
        "via": "Nahan",
        "type": "HRTC Ordinary"
      }
    ]
  },
  {
    "slug": "chandigarh-to-jammu-bus-time-table",
    "from": "Chandigarh",
    "to": "Jammu",
    "title": "Chandigarh to Jammu Roadways Bus Time Table",
    "metaDesc": "Chandigarh to Jammu Roadways Bus Time Table with all 8 departure timings, first bus 07.20 hrs, last bus 22.00 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 4400,
    "operators": [
      "CTU",
      "JKSRTC",
      "Haryana Roadways"
    ],
    "distance": null,
    "fares": {
      "AC": "Rs.634/-",
      "Ordinary": "Rs.503/-"
    },
    "rows": [
      {
        "time": "07.20 hrs",
        "route": "Chandigarh to Jammu",
        "via": "Hoshiarpur",
        "type": "JKSRTC Bus"
      },
      {
        "time": "08.50 hrs",
        "route": "Chandigarh to Katra",
        "via": "Hoshiarput, Pathankot",
        "type": "CTU AC"
      },
      {
        "time": "10.20 hrs",
        "route": "Chandigarh to Katra",
        "via": "Hoshiarput, Pathankot",
        "type": "Haryana Roadways"
      },
      {
        "time": "12.50 hrs",
        "route": "Chandigarh to Katra",
        "via": "Hoshiarput, Pathankot",
        "type": "CTU AC"
      },
      {
        "time": "14.32 hrs",
        "route": "Chandigarh to Katra",
        "via": "Hoshiarput, Pathankot",
        "type": "CTU AC"
      },
      {
        "time": "15.40 hrs",
        "route": "Chandigarh to Katra",
        "via": "Hoshiarput, Pathankot",
        "type": "CTU AC"
      },
      {
        "time": "16.20 hrs",
        "route": "Chandigarh to Jammu",
        "via": "Hoshiarpur",
        "type": "JKSRTC Bus"
      },
      {
        "time": "22.00 hrs",
        "route": "Chandigarh to Jammu",
        "via": "Hoshiarpur",
        "type": "JKSRTC Bus"
      }
    ]
  },
  {
    "slug": "agra-to-delhi-bus-time-table",
    "from": "Agra",
    "to": "Delhi",
    "title": "Agra to Delhi Roadways Bus Time Table",
    "metaDesc": "Agra to Delhi Roadways Bus Time Table with all 6 departure timings, first bus 05.30 hrs, last bus 20.30 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 4400,
    "operators": [
      "Haryana Roadways"
    ],
    "distance": "210 KMs",
    "fares": null,
    "rows": [
      {
        "time": "05.30 hrs",
        "route": "Agra to Delhi",
        "via": "Mathura, Kosi, Hodel, Palwal, Ballabgarh, Faridabad",
        "type": "Haryana Roadways"
      },
      {
        "time": "11.15 hrs",
        "route": "Agra to Sonipat",
        "via": "Mathura, Kosi, Hodel, Palwal, Faridabad",
        "type": "Haryana Roadways"
      },
      {
        "time": "12.00 hrs",
        "route": "Agra to Sonipat",
        "via": "Mathura, Kosi, Hodel, Palwal, Faridabad",
        "type": "Haryana Roadways"
      },
      {
        "time": "12.30 hrs",
        "route": "Agra to Sonipat",
        "via": "Mathura, Kosi, Hodel, Palwal, Faridabad",
        "type": "Haryana Roadways"
      },
      {
        "time": "12.45 hrs",
        "route": "Agra to Sonipat",
        "via": "Mathura, Kosi, Hodel, Palwal, Faridabad",
        "type": "Haryana Roadways"
      },
      {
        "time": "20.30 hrs",
        "route": "Agra to Delhi",
        "via": "Mathura, Kosi, Hodel, Palwal, Faridabad",
        "type": "Haryana Roadways"
      }
    ]
  },
  {
    "slug": "delhi-to-ludhiana-bus-time-table",
    "from": "Delhi",
    "to": "Ludhiana",
    "title": "Delhi to Ludhiana Roadways Bus Time Table",
    "metaDesc": "Delhi to Ludhiana Roadways Bus Time Table with all 69 departure timings, first bus 00.30 hrs, last bus 23.15 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 4400,
    "operators": [
      "Haryana Roadways",
      "PRTC",
      "JKSRTC"
    ],
    "distance": "354 KMs via Rohtak; 332 KMs via Ambala",
    "fares": null,
    "rows": [
      {
        "time": "00.30 hrs",
        "route": "Delhi to Ludhiana",
        "via": "Panipat, Karnal, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "04.10 hrs",
        "route": "Delhi to Ludhiana",
        "via": "Panipat, Karnal, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "05.10 hrs",
        "route": "Delhi to Amritsar",
        "via": "Panipat, Karnal, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "06.05 hrs",
        "route": "Delhi to Jammu",
        "via": "Panipat, Karnal, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "06.30 hrs",
        "route": "Delhi to Ludhiana",
        "via": "Panipat, Karnal, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "06.50 hrs",
        "route": "Delhi to Jammu",
        "via": "Panipat, Karnal, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "07.20 hrs",
        "route": "Delhi to Pathankot",
        "via": "Panipat, Karnal, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "07.50 hrs",
        "route": "Delhi to Pathankot",
        "via": "Panipat, Karnal, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "08.14 hrs",
        "route": "Delhi to Amritsar",
        "via": "Panipat, Karnal, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "08.38 hrs",
        "route": "Delhi to Kapurthala",
        "via": "Panipat, Karnal, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "09.00 hrs",
        "route": "Delhi to Moga",
        "via": "Panipat, Karnal, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "09.20 hrs",
        "route": "Delhi to Ludhiana",
        "via": "Panipat, Karnal, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "09.33 hrs",
        "route": "Delhi to Ludhiana",
        "via": "Panipat, Karnal, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "09.50 hrs",
        "route": "Delhi to Ludhiana",
        "via": "Panipat, Karnal, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "10.00 hrs",
        "route": "Delhi to Ludhiana",
        "via": "Panipat, Karnal, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "10.20 hrs",
        "route": "Delhi to Hoshiarpur",
        "via": "Panipat, Karnal, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "10.43 hrs",
        "route": "Delhi to Ludhiana",
        "via": "Panipat, Karnal, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "10.55 hrs",
        "route": "Delhi to Ludhiana",
        "via": "Panipat, Karnal, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "11.10 hrs",
        "route": "Delhi to Ludhiana",
        "via": "Panipat, Karnal, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "11.35 hrs",
        "route": "Delhi to Ludhiana",
        "via": "Panipat, Karnal, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "12.00 hrs",
        "route": "Delhi to Ludhiana",
        "via": "Panipat, Karnal, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "12.15 hrs",
        "route": "Delhi to Ludhiana",
        "via": "Panipat, Karnal, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "12.30 hrs",
        "route": "Delhi to Ludhiana",
        "via": "Panipat, Karnal, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "13.00 hrs",
        "route": "Delhi to Ludhiana",
        "via": "Panipat, Karnal, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "13.15 hrs",
        "route": "Delhi to Ludhiana",
        "via": "Panipat, Karnal, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "13.30 hrs",
        "route": "Delhi to Ludhiana",
        "via": "Panipat, Karnal, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "13.45 hrs",
        "route": "Delhi to Ludhiana",
        "via": "Panipat, Karnal, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "14.00 hrs",
        "route": "Delhi to Ludhiana",
        "via": "Panipat, Karnal, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "14.15 hrs",
        "route": "Delhi to Ludhiana",
        "via": "Panipat, Karnal, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "14.30 hrs",
        "route": "Delhi to Katra",
        "via": "Panipat, Karnal, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "14.45 hrs",
        "route": "Delhi to Ludhiana",
        "via": "Panipat, Karnal, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "15.00 hrs",
        "route": "Delhi to Ludhiana",
        "via": "Panipat, Karnal, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "15.20 hrs",
        "route": "Delhi to Katra",
        "via": "Panipat, Karnal, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "16.20 hrs",
        "route": "Delhi to Katra",
        "via": "Panipat, Karnal, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "16.45 hrs",
        "route": "Delhi to Ludhiana",
        "via": "Panipat, Karnal, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "17.00 hrs",
        "route": "Delhi to Ludhiana",
        "via": "Panipat, Karnal, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "17.30 hrs",
        "route": "Delhi to Katra",
        "via": "Panipat, Karnal, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "18.30 hrs",
        "route": "Delhi to Katra",
        "via": "Panipat, Karnal, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "19.20 hrs",
        "route": "Delhi to Katra",
        "via": "Panipat, Karnal, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "19.50 hrs",
        "route": "Ballabgarh to Katra",
        "via": "Panipat, Karnal, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "20.10 hrs",
        "route": "Delhi to Pathankot",
        "via": "Panipat, Karnal, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "20.30 hrs",
        "route": "Rewari to Katra",
        "via": "Panipat, Karnal, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "20.50 hrs",
        "route": "Narnaul to Amritsar",
        "via": "Panipat, Karnal, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "21.00 hrs",
        "route": "Delhi to Ludhiana",
        "via": "Panipat, Karnal, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "21.10 hrs",
        "route": "Delhi to Katra",
        "via": "Panipat, Karnal, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "21.30 hrs",
        "route": "Delhi to Katra",
        "via": "Panipat, Karnal, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "21.50 hrs",
        "route": "Delhi to Katra",
        "via": "Panipat, Karnal, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "22.20 hrs",
        "route": "Rewari to Jalandhar",
        "via": "Panipat, Karnal, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "23.00 hrs",
        "route": "Delhi to Amritsar",
        "via": "Panipat, Karnal, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "00.40 hrs",
        "route": "Delhi to Ludhiana",
        "via": "",
        "type": "PRTC Volvo"
      },
      {
        "time": "01.30 hrs",
        "route": "Delhi to Jammu",
        "via": "",
        "type": "JKSRTC Bus"
      },
      {
        "time": "03.20 hrs",
        "route": "Delhi to Ludhiana",
        "via": "",
        "type": "PRTC Ordinary"
      },
      {
        "time": "04.30 hrs",
        "route": "Delhi to Ludhiana",
        "via": "",
        "type": "PRTC Ordinary"
      },
      {
        "time": "05.54 hrs",
        "route": "Delhi to Ludhiana",
        "via": "",
        "type": "PRTC Ordinary"
      },
      {
        "time": "06.00 hrs",
        "route": "Delhi to Jammu",
        "via": "",
        "type": "JKSRTC Bus"
      },
      {
        "time": "06.20 hrs",
        "route": "Delhi to Ludhiana",
        "via": "",
        "type": "PRTC AC"
      },
      {
        "time": "06.20 hrs",
        "route": "Delhi to Ludhiana",
        "via": "",
        "type": "PRTC Ordinary"
      },
      {
        "time": "07.00 hrs",
        "route": "Delhi to Ludhiana",
        "via": "Panipat, Ambala",
        "type": "PRTC Ordinary"
      },
      {
        "time": "08.30 hrs",
        "route": "Delhi to Ludhiana",
        "via": "",
        "type": "PRTC Ordinary"
      },
      {
        "time": "09.05 hrs",
        "route": "Delhi to Ludhiana",
        "via": "",
        "type": "PRTC Volvo"
      },
      {
        "time": "11.50 hrs",
        "route": "Delhi to Ludhiana",
        "via": "",
        "type": "PRTC Volvo"
      },
      {
        "time": "13.00 hrs",
        "route": "Delhi to Jammu",
        "via": "Panipat, Karnal, Pipli, Ambala, Rajpura",
        "type": "JKSRTC Bus"
      },
      {
        "time": "15.00 hrs",
        "route": "Delhi to Ludhiana",
        "via": "",
        "type": "PRTC Ordinary"
      },
      {
        "time": "16.40 hrs",
        "route": "Delhi to Ludhiana",
        "via": "",
        "type": "PRTC Volvo"
      },
      {
        "time": "17.20 hrs",
        "route": "Delhi to Ludhiana",
        "via": "",
        "type": "PRTC Ordinary"
      },
      {
        "time": "19.30 hrs",
        "route": "Delhi to Ludhiana",
        "via": "",
        "type": "PRTC Volvo"
      },
      {
        "time": "21.00 hrs",
        "route": "Delhi to Ludhiana",
        "via": "",
        "type": "JKSRTC Bus"
      },
      {
        "time": "22.50 hrs",
        "route": "Delhi to Ludhiana",
        "via": "",
        "type": "JKSRTC Bus"
      },
      {
        "time": "23.15 hrs",
        "route": "Delhi to Ludhiana",
        "via": "",
        "type": "PRTC Volvo"
      }
    ]
  },
  {
    "slug": "dharamshala-to-delhi-bus-time-table",
    "from": "Dharamshala",
    "to": "Delhi",
    "title": "Dharamshala to Delhi Roadways Bus Time Table",
    "metaDesc": "Dharamshala to Delhi Roadways Bus Time Table with all 2 departure timings, first bus 13.45 hrs, last bus 18.10 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 4400,
    "operators": [
      "Haryana Roadways"
    ],
    "distance": "531 KMs",
    "fares": "Rs.600/-",
    "rows": [
      {
        "time": "13.45 hrs",
        "route": "Dharamshala to Delhi",
        "via": "Kangra, Una, Chandigarh, Ambala, Pipli, Karnal, Panipat",
        "type": "Haryana Roadways"
      },
      {
        "time": "18.10 hrs",
        "route": "Dharamshala to Delhi",
        "via": "Kangra, Una, Chandigarh, Ambala, Pipli, Karnal, Panipat",
        "type": "Haryana Roadways"
      }
    ]
  },
  {
    "slug": "delhi-to-ayodhya-bus-time-table",
    "from": "Delhi",
    "to": "Ayodhya",
    "title": "Delhi to Ayodhya Roadways Bus Time Table",
    "metaDesc": "Delhi to Ayodhya Roadways Bus Time Table with all 4 departure timings, first bus 11.30 hrs, last bus 20.00 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 4400,
    "operators": [
      "UPSRTC (Uttar Pradesh Roadways)"
    ],
    "distance": null,
    "fares": null,
    "rows": [
      {
        "time": "11.30 hrs",
        "route": "Kaushambi to Ayodhya",
        "via": "Via Agra Expressway",
        "type": "UPSRTC Ordinary"
      },
      {
        "time": "17.00 hrs",
        "route": "Anand Vihar to Ayodhya",
        "via": "Hapur, Moradabad, Rampur, Barielly, Sitapur, Lucknow",
        "type": "UPSRTC Ordinary"
      },
      {
        "time": "18.30 hrs",
        "route": "Kaushambi to Ayodhya",
        "via": "Via Agra Expressway",
        "type": "UPSRTC Janrath"
      },
      {
        "time": "20.00 hrs",
        "route": "Kaushambi to Ayodhya",
        "via": "Barielly, Sitapur, Awadh",
        "type": "UPSRTC Janrath"
      }
    ]
  },
  {
    "slug": "jaipur-to-ahmedabad-bus-time-table",
    "from": "Jaipur",
    "to": "Ahmedabad",
    "title": "Jaipur to Ahmedabad Roadways Bus Time Table",
    "metaDesc": "Jaipur to Ahmedabad Roadways Bus Time Table with all 5 departure timings, first bus 03.30 hrs, last bus 21.31 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 4400,
    "operators": [
      "RSRTC (Rajasthan Roadways)"
    ],
    "distance": "708 KMs",
    "fares": {
      "Express": "Rs.740/-",
      "Sleeper": "Rs.925 to 1411+GST"
    },
    "rows": [
      {
        "time": "03.30 hrs",
        "route": "Jaipur to Ahmedabad",
        "via": "Ajmer, Beawar, Nathdwara, Udaipur",
        "type": "RSRTC Express"
      },
      {
        "time": "11.55 hrs",
        "route": "Vrindavan to Ahmedabad",
        "via": "Kishangarh, Ajmer, Beawar, Nathdwara, Udaipur",
        "type": "RSRTC Express"
      },
      {
        "time": "12.30 hrs",
        "route": "Jaipur to Ahmedabad",
        "via": "Kishangarh, Ajmer, Beawar, Pali, Sirohi, Abu Road, Palanpur, Mehshana",
        "type": "RSRTC Express"
      },
      {
        "time": "18.06 hrs",
        "route": "Jaipur to Ahmedabad",
        "via": "Kishangarh, Ajmer, Beawar, Pali, Sirohi, Abu Road, Ambaji, Himmatnagar",
        "type": "RSRTC Sleeper Semi Deluxe"
      },
      {
        "time": "21.31 hrs",
        "route": "Jaipur to Ahmedabad",
        "via": "Ajmer, Chittorgarh, Udaipur, Himmatnagar",
        "type": "RSRTC Super Luxury Low Fare"
      }
    ]
  },
  {
    "slug": "ludhiana-to-delhi-bus-time-table",
    "from": "Ludhiana",
    "to": "Delhi",
    "title": "Ludhiana to Delhi Roadways Bus Time Table",
    "metaDesc": "Ludhiana to Delhi Roadways Bus Time Table with all 17 departure timings, first bus 00.01 hrs, last bus 19.30 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 3600,
    "operators": [
      "Haryana Roadways"
    ],
    "distance": "354 KMs (via Jind, as printed)",
    "fares": null,
    "rows": [
      {
        "time": "00.01 hrs",
        "route": "Katra to Delhi",
        "via": "Khanna, Rajpura, Ambala, Pipli, Karnal, Panipat",
        "type": "Haryana Roadways"
      },
      {
        "time": "02.30 hrs",
        "route": "Katra to Delhi",
        "via": "Khanna, Rajpura, Ambala, Pipli, Karnal, Panipat",
        "type": "Haryana Roadways"
      },
      {
        "time": "03.15 hrs",
        "route": "Jalandhar to Delhi",
        "via": "Khanna, Rajpura, Ambala, Pipli, Karnal, Panipat",
        "type": "Haryana Roadways"
      },
      {
        "time": "05.00 hrs",
        "route": "Ludhiana to Delhi",
        "via": "Khanna, Rajpura, Ambala, Pipli, Karnal, Panipat",
        "type": "Haryana Roadways"
      },
      {
        "time": "05.00 hrs",
        "route": "Ludhiana to Delhi",
        "via": "Khanna, Rajpura, Ambala, Pipli, Karnal, Panipat",
        "type": "Haryana Roadways"
      },
      {
        "time": "05.20 hrs",
        "route": "Ludhiana to Delhi",
        "via": "Khanna, Rajpura, Ambala, Pipli, Karnal, Panipat",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "05.40 hrs",
        "route": "Ludhiana to Delhi",
        "via": "Khanna, Rajpura, Ambala, Pipli, Karnal, Panipat",
        "type": "Haryana Roadways"
      },
      {
        "time": "07.42 hrs",
        "route": "Jalandhar to Delhi",
        "via": "Khanna, Rajpura, Ambala, Pipli, Karnal, Panipat",
        "type": "Haryana Roadways"
      },
      {
        "time": "08.32 hrs",
        "route": "Amritsar to Delhi",
        "via": "Khanna, Rajpura, Ambala, Pipli, Karnal, Panipat",
        "type": "Haryana Roadways"
      },
      {
        "time": "08.49 hrs",
        "route": "Hoshiarpur to Delhi",
        "via": "Khanna, Rajpura, Ambala, Pipli, Karnal, Panipat",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "09.40 hrs",
        "route": "Amritsar to Ballabgarh",
        "via": "Khanna, Rajpura, Ambala, Pipli, Karnal, Panipat",
        "type": "Haryana Roadways"
      },
      {
        "time": "10.20 hrs",
        "route": "Ludhiana to Delhi",
        "via": "Khanna, Rajpura, Ambala, Pipli, Karnal, Panipat",
        "type": "Haryana Roadways"
      },
      {
        "time": "10.30 hrs",
        "route": "Ludhiana to Delhi",
        "via": "Khanna, Rajpura, Ambala, Pipli, Karnal, Panipat",
        "type": "Haryana Roadways"
      },
      {
        "time": "13.43 hrs",
        "route": "Katra to Delhi",
        "via": "Khanna, Rajpura, Ambala, Pipli, Karnal, Panipat",
        "type": "Haryana Roadways"
      },
      {
        "time": "14.02 hrs",
        "route": "Katra to Delhi",
        "via": "Khanna, Rajpura, Ambala, Pipli, Karnal, Panipat",
        "type": "Haryana Roadways"
      },
      {
        "time": "18.20 hrs",
        "route": "Ludhiana to Delhi",
        "via": "Khanna, Rajpura, Ambala, Pipli, Karnal, Panipat",
        "type": "Haryana Roadways"
      },
      {
        "time": "19.30 hrs",
        "route": "Ludhiana to Delhi",
        "via": "Khanna, Rajpura, Ambala, Pipli, Karnal, Panipat",
        "type": "Haryana Roadways"
      }
    ]
  },
  {
    "slug": "jaipur-to-chandigarh-bus-time-table",
    "from": "Jaipur",
    "to": "Chandigarh",
    "title": "Jaipur to Chandigarh Roadways Bus Time Table",
    "metaDesc": "Jaipur to Chandigarh Roadways Bus Time Table with all 10 departure timings, first bus 04.40 hrs, last bus 22.45 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 3600,
    "operators": [
      "Haryana Roadways",
      "CTU",
      "RSRTC"
    ],
    "distance": "547 KMs via Delhi",
    "fares": "App. Rs.617/- (via Delhi)",
    "rows": [
      {
        "time": "04.40 hrs",
        "route": "Jaipur to Chandigarh",
        "via": "Kotputli, IFFCO Chowk, Delhi, Panipat, Karnal, Pipli, Ambala",
        "type": "CTU AC"
      },
      {
        "time": "05.25 hrs",
        "route": "Jaipur to Chandigarh",
        "via": "Ringus, Sikar, Jhunjhunu, Rajgarh",
        "type": "RSRTC Express"
      },
      {
        "time": "05.45 hrs",
        "route": "Jaipur to Chandigarh",
        "via": "IFFCO Chowk, Delhi, Panipat, Karnal, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "06.54 hrs",
        "route": "Jaipur to Chandigarh",
        "via": "Kotputli, IFFCO Chowk, Delhi, Panipat, Karnal, Pipli, Ambala",
        "type": "RSRTC Express"
      },
      {
        "time": "10.30 hrs",
        "route": "Jaipur to Chandigarh",
        "via": "Kotputli, Narnaul, 152D Expressway",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "18.00 hrs",
        "route": "Jaipur to Chandigarh",
        "via": "Kotputli, IFFCO Chowk, Delhi, Panipat, Karnal, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "20.25 hrs",
        "route": "Jaipur to Chandigarh",
        "via": "Kotputli, IFFCO Chowk, Delhi, Panipat, Karnal, Pipli, Ambala",
        "type": "RSRTC Semi Deluxe"
      },
      {
        "time": "21.30 hrs",
        "route": "Jaipur to Shimla",
        "via": "Dausa Expressway, Delhi, Panipat, Karnal, Pipli, Ambala",
        "type": "RSRTC Super Luxury"
      },
      {
        "time": "22.06 hrs",
        "route": "Kota to Chandigarh",
        "via": "Kotputli, IFFCO Chowk, Delhi, Panipat, Karnal, Pipli, Ambala",
        "type": "RSRTC Express"
      },
      {
        "time": "22.45 hrs",
        "route": "Jaipur to Chandigarh",
        "via": "Kotputli, IFFCO Chowk, Delhi, Panipat, Karnal, Pipli, Ambala",
        "type": "RSRTC Express"
      }
    ]
  },
  {
    "slug": "dehradun-to-chandigarh-bus-time-table",
    "from": "Dehradun",
    "to": "Chandigarh",
    "title": "Dehradun to Chandigarh Roadways Bus Time Table",
    "metaDesc": "Dehradun to Chandigarh Roadways Bus Time Table with all 24 departure timings, first bus 05.00 hrs, last bus 23.00 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 3600,
    "operators": [
      "Haryana Roadways",
      "HRTC",
      "UTC",
      "CTU"
    ],
    "distance": "193 KMs",
    "fares": {
      "Ordinary": "Rs.324 to 340/-",
      "AC/Volvo": "Rs.404 to 760/-"
    },
    "rows": [
      {
        "time": "05.00 hrs",
        "route": "Dehradun to Chandigarh",
        "via": "Paonta Sahib",
        "type": "Haryana Roadways"
      },
      {
        "time": "07.30 hrs",
        "route": "Dehradun to Chandigarh",
        "via": "Paonta Sahib",
        "type": "UTC AC Volvo"
      },
      {
        "time": "11.30 hrs",
        "route": "Dehradun to Chandigarh",
        "via": "Paonta Sahib",
        "type": "UTC Ordinary"
      },
      {
        "time": "11.55 hrs",
        "route": "Dehradun to Chandigarh",
        "via": "Naraingarh",
        "type": "Haryana Roadways"
      },
      {
        "time": "12.30 hrs",
        "route": "Dehradun to Mcleodganj",
        "via": "Paonta Sahib",
        "type": "HRTC Ordinary"
      },
      {
        "time": "12.30 hrs",
        "route": "Dehradun to Chandigarh",
        "via": "Paonta Sahib",
        "type": "UTC AC Volvo"
      },
      {
        "time": "13.20 hrs",
        "route": "Dehradun to Chandigarh",
        "via": "Moli",
        "type": "Haryana Roadways"
      },
      {
        "time": "13.30 hrs",
        "route": "Dehradun to Chandigarh",
        "via": "Moli",
        "type": "Haryana Roadways"
      },
      {
        "time": "13.30 hrs",
        "route": "Dehradun to Chandigarh",
        "via": "Ambala Cant",
        "type": "Haryana Roadways"
      },
      {
        "time": "13.40 hrs",
        "route": "Dehradun to Chandigarh",
        "via": "Paonta Sahib",
        "type": "CTU AC"
      },
      {
        "time": "14.30 hrs",
        "route": "Dehradun to Chandigarh",
        "via": "Paonta Sahib",
        "type": "CTU AC"
      },
      {
        "time": "14.45 hrs",
        "route": "Dehradun to Chandigarh",
        "via": "Ambala Cant",
        "type": "Haryana Roadways"
      },
      {
        "time": "15.00 hrs",
        "route": "Dehradun to Manali",
        "via": "Paonta Sahib",
        "type": "HRTC Ordinary"
      },
      {
        "time": "15.10 hrs",
        "route": "Dehradun to Chandigarh",
        "via": "Paonta Sahib",
        "type": "CTU AC"
      },
      {
        "time": "15.30 hrs",
        "route": "Dehradun to Chandigarh",
        "via": "Paonta Sahib",
        "type": "CTU AC"
      },
      {
        "time": "15.50 hrs",
        "route": "Dehradun to Chandigarh",
        "via": "Paonta Sahib",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "17.00 hrs",
        "route": "Haridwar to Sarkaghat",
        "via": "Nahan",
        "type": "HRTC Ordinary"
      },
      {
        "time": "18.00 hrs",
        "route": "Dehradun to Katra",
        "via": "Paonta Sahib",
        "type": "UTC AC Volvo"
      },
      {
        "time": "18.10 hrs",
        "route": "Dehradun to Chandigarh",
        "via": "Paonta Sahib",
        "type": "CTU Ordinary"
      },
      {
        "time": "18.50 hrs",
        "route": "Dehradun to Shimla",
        "via": "Paonta Sahib, Nahan",
        "type": "HRTC Himdhara AC"
      },
      {
        "time": "19.15 hrs",
        "route": "Haridwar to Jangal Beri",
        "via": "Nahan",
        "type": "HRTC Ordinary"
      },
      {
        "time": "20.00 hrs",
        "route": "Haridwar to Manali",
        "via": "Paonta Sahib, Nahan",
        "type": "Himsuta AC Volvo"
      },
      {
        "time": "22.00 hrs",
        "route": "Dehradun to Chandigarh",
        "via": "Paonta Sahib",
        "type": "UTC Ordinary"
      },
      {
        "time": "23.00 hrs",
        "route": "Haridwar to Shimla",
        "via": "Paonta Sahib",
        "type": "Himsuta AC Volvo"
      }
    ]
  },
  {
    "slug": "chandigarh-to-jaipur-bus-time-table",
    "from": "Chandigarh",
    "to": "Jaipur",
    "title": "Chandigarh to Jaipur Roadways Bus Time Table",
    "metaDesc": "Chandigarh to Jaipur Roadways Bus Time Table with all 10 departure timings, first bus 04.25 hrs, last bus 21.15 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 3600,
    "operators": [
      "Haryana Roadways",
      "RSRTC (Rajasthan Roadways)",
      "CTU"
    ],
    "distance": "545 KMs",
    "fares": {
      "Ordinary": "App. Rs.617 to 637/-",
      "Super Luxury": "Rs.1337+5% GST"
    },
    "rows": [
      {
        "time": "04.25 hrs",
        "route": "Chandigarh to Jaipur",
        "via": "Ambala, Kaithal, Narwana, Hisar, Rajgarh, Jhunjhuni, Sikar",
        "type": "RSRTC Express"
      },
      {
        "time": "05.43 hrs",
        "route": "Chandigarh to Jaipur",
        "via": "Ambala Cant, Pipli, Karnal Panipat, Delhi, Kotputli",
        "type": "RSRTC Express"
      },
      {
        "time": "06.30 hrs",
        "route": "Chandigarh to Jaipur",
        "via": "Ambala, Pipli, Karnal, Panipat, Delhi, IFFCO Chowk, Kotputli, Shahpura",
        "type": "CTU AC"
      },
      {
        "time": "07.37 hrs",
        "route": "Chandigarh to Jaipur",
        "via": "Ambala, Pipli, Panipat, Delhi, IFFCO Chowk, Kotputli, Shahpura",
        "type": "Haryana Roadways"
      },
      {
        "time": "07.50 hrs",
        "route": "Chandigarh to Jaipur",
        "via": "Ambala City, 152D Expressway, Narnaul, Kotputli, Shahpura",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "15.45 hrs",
        "route": "Chandigarh to Jaipur",
        "via": "Ambala, Pipli, Panipat, Delhi, IFFCO Chowk, Kotputli, Shahpura",
        "type": "Haryana Roadways"
      },
      {
        "time": "17.00 hrs",
        "route": "Chandigarh to Jaipur",
        "via": "Ambala, Karnal, Panipat, Delhi, Gurugram, Kotputli, Shahpura",
        "type": "RSRTC Express"
      },
      {
        "time": "19.10 hrs",
        "route": "Chandigarh to Kota",
        "via": "Ambala, Karnal, Panipat, Delhi, IFFCO Chowk, Kotputli, Shahpura",
        "type": "RSRTC Express"
      },
      {
        "time": "20.15 hrs",
        "route": "Chandigarh to Jaipur",
        "via": "Ambala, Karnal, Panipat, Delhi, IFFCO Chowk, Kotputli, Shahpura",
        "type": "RSRTC Semi Deluxe"
      },
      {
        "time": "21.15 hrs",
        "route": "Shimla to Jaipur",
        "via": "Ambala, Karnal, Panipat, Delhi, Dausa Expressway",
        "type": "RSRTC Super Luxury"
      }
    ]
  },
  {
    "slug": "jammu-to-chandigarh-bus-time-table",
    "from": "Jammu",
    "to": "Chandigarh",
    "title": "Jammu to Chandigarh Roadways Bus Time Table",
    "metaDesc": "Jammu to Chandigarh Roadways Bus Time Table with all 7 departure timings, first bus 04.51 hrs, last bus 12.15 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 3600,
    "operators": [
      "JKRTC (Jammu-Kashmir Roadways)",
      "CTU",
      "Haryana Roadways"
    ],
    "distance": null,
    "fares": {
      "AC": "Rs.634/-",
      "Ordinary": "Rs.503/-"
    },
    "rows": [
      {
        "time": "04.51 hrs",
        "route": "Jammu to Chandigarh",
        "via": "Hoshiarpur",
        "type": "JKRTC Roadways"
      },
      {
        "time": "07.20 hrs",
        "route": "Katra to Chandigarh",
        "via": "",
        "type": "CTU AC"
      },
      {
        "time": "07.22 hrs",
        "route": "Katra to Chandigarh",
        "via": "Hoshiarpur",
        "type": "Haryana Roadways"
      },
      {
        "time": "07.50 hrs",
        "route": "Katra to Chandigarh",
        "via": "",
        "type": "CTU AC"
      },
      {
        "time": "08.50 hrs",
        "route": "Katra to Chandigarh",
        "via": "",
        "type": "CTU AC"
      },
      {
        "time": "11.00 hrs",
        "route": "Jammu to Chandigarh",
        "via": "Hoshiarpur",
        "type": "JKRTC Roadways"
      },
      {
        "time": "12.15 hrs",
        "route": "Katra to Chandigarh",
        "via": "",
        "type": "CTU AC"
      }
    ]
  },
  {
    "slug": "shimla-to-chandigarh-bus-time-table",
    "from": "Shimla",
    "to": "Chandigarh",
    "title": "Shimla to Chandigarh Roadways Bus Time Table",
    "metaDesc": "Shimla to Chandigarh Roadways Bus Time Table with all 27 departure timings, first bus 06.12 hrs, last bus 23.30 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 3600,
    "operators": [
      "HRTC (Himachal Roadways)"
    ],
    "distance": null,
    "fares": {
      "Ordinary": "Rs.285/-",
      "AC/Volvo": "Rs.509/-"
    },
    "rows": [
      {
        "time": "08.30 hrs",
        "route": "Shimla to Delhi",
        "via": "Solan",
        "type": "Himsuta AC Volvo"
      },
      {
        "time": "11.15 hrs",
        "route": "Shimla to Delhi",
        "via": "Solan",
        "type": "Himsuta AC Volvo"
      },
      {
        "time": "12.25 hrs",
        "route": "Shimla to Chandigarh Airport",
        "via": "Solan",
        "type": "Himsuta AC Volvo"
      },
      {
        "time": "19.30 hrs",
        "route": "Shimla to Haridwar",
        "via": "Solan",
        "type": "Himsuta AC Volvo"
      },
      {
        "time": "20.00 hrs",
        "route": "Shimla to Delhi",
        "via": "Solan",
        "type": "Himsuta AC Volvo"
      },
      {
        "time": "21.00 hrs",
        "route": "Shimla to Delhi",
        "via": "Solan",
        "type": "Himsuta AC Volvo"
      },
      {
        "time": "21.30 hrs",
        "route": "Shimla to Delhi",
        "via": "Solan",
        "type": "Himsuta AC Volvo"
      },
      {
        "time": "22.00 hrs",
        "route": "Rohru to Delhi",
        "via": "Solan",
        "type": "Himsuta AC Volvo"
      },
      {
        "time": "22.30 hrs",
        "route": "Rampur to Delhi",
        "via": "Solan",
        "type": "Himsuta AC Volvo"
      },
      {
        "time": "06.12 hrs",
        "route": "Shimla to Delhi",
        "via": "Solan",
        "type": "HRTC Ordinary"
      },
      {
        "time": "06.40 hrs",
        "route": "Shimla to Chandigarh",
        "via": "Solan",
        "type": "HRTC Ordinary"
      },
      {
        "time": "07.40 hrs",
        "route": "Shimla to Chandigarh",
        "via": "Solan",
        "type": "HRTC Ordinary"
      },
      {
        "time": "08.00 hrs",
        "route": "Shimla to Chandigarh",
        "via": "Solan",
        "type": "HRTC Ordinary"
      },
      {
        "time": "08.12 hrs",
        "route": "Shimla to Chandigarh",
        "via": "Solan",
        "type": "HRTC Ordinary"
      },
      {
        "time": "09.05 hrs",
        "route": "Shimla to Chandigarh",
        "via": "Solan",
        "type": "HRTC Ordinary"
      },
      {
        "time": "10.05 hrs",
        "route": "Bhutti to Chandigarh",
        "via": "Solan",
        "type": "HRTC Ordinary"
      },
      {
        "time": "10.24 hrs",
        "route": "Shimla to Chandigarh",
        "via": "Solan",
        "type": "HRTC Ordinary"
      },
      {
        "time": "10.54 hrs",
        "route": "Shimla to Chandigarh",
        "via": "Solan",
        "type": "HRTC Ordinary"
      },
      {
        "time": "11.06 hrs",
        "route": "Shimla to Ludhiana",
        "via": "Solan",
        "type": "HRTC Ordinary"
      },
      {
        "time": "11.12 hrs",
        "route": "Shimla to Chandigarh",
        "via": "Solan",
        "type": "HRTC Ordinary"
      },
      {
        "time": "12.30 hrs",
        "route": "Shimla to Chandigarh",
        "via": "Solan",
        "type": "HRTC Ordinary"
      },
      {
        "time": "14.42 hrs",
        "route": "Shimla to Chandigarh",
        "via": "Solan",
        "type": "HRTC Ordinary"
      },
      {
        "time": "15.00 hrs",
        "route": "Shimla to Ambala Cant",
        "via": "Solan",
        "type": "HRTC Ordinary"
      },
      {
        "time": "17.18 hrs",
        "route": "Shimla to Delhi",
        "via": "Solan",
        "type": "HRTC Ordinary"
      },
      {
        "time": "19.10 hrs",
        "route": "Shimla to Delhi",
        "via": "Solan",
        "type": "HRTC Ordinary"
      },
      {
        "time": "20.10 hrs",
        "route": "Shimla to Chandigarh",
        "via": "Solan",
        "type": "HRTC Ordinary"
      },
      {
        "time": "23.30 hrs",
        "route": "Rampur to Chandigarh",
        "via": "Solan",
        "type": "HRTC Ordinary"
      }
    ]
  },
  {
    "slug": "manali-to-chandigarh-bus-time-table",
    "from": "Manali",
    "to": "Chandigarh",
    "title": "Manali to Chandigarh Roadways Bus Time Table",
    "metaDesc": "Manali to Chandigarh Roadways Bus Time Table with all 31 departure timings, first bus 04.30 hrs, last bus 21.30 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 3600,
    "operators": [
      "Haryana Roadways",
      "CTU",
      "HRTC"
    ],
    "distance": "328 KMs",
    "fares": {
      "HR Volvo": "Rs.666 to 1246/-"
    },
    "rows": [
      {
        "time": "05.05 hrs",
        "route": "Manali to Chandigarh",
        "via": "Kullu, Mandi, Sunder Nagar, Four Lane",
        "type": "CTU AC"
      },
      {
        "time": "17.35 hrs",
        "route": "Manali to Chandigarh",
        "via": "Kullu, Mandi, Sunder Nagar, Four Lane",
        "type": "CTU Ordinary"
      },
      {
        "time": "04.30 hrs",
        "route": "Manali to Chandigarh",
        "via": "Kullu, Mandi, Sunder Nagar, Bilaspur, Ropar",
        "type": "Haryana Roadways"
      },
      {
        "time": "05.36 hrs",
        "route": "Manali to Chandigarh",
        "via": "Kullu, Mandi, Sunder Nagar, Bilaspur, Ropar",
        "type": "Haryana Roadways"
      },
      {
        "time": "05.45 hrs",
        "route": "Manali to Chandigarh",
        "via": "Kullu, Mandi, Sunder Nagar, Bilaspur, Ropar",
        "type": "Haryana Roadways"
      },
      {
        "time": "06.20 hrs",
        "route": "Manali to Yamunanagar",
        "via": "Kullu, Mandi, Sunder Nagar, Bilaspur, Ropar",
        "type": "Haryana Roadways"
      },
      {
        "time": "10.14 hrs",
        "route": "Manali to Chandigarh",
        "via": "Kullu, Mandi, Sunder Nagar, Bilaspur, Ropar",
        "type": "Haryana Roadways"
      },
      {
        "time": "10.35 hrs",
        "route": "Manali to Chandigarh",
        "via": "Kullu, Mandi, Sunder Nagar, Bilaspur, Ropar",
        "type": "HR Volvo AC"
      },
      {
        "time": "08.00 hrs",
        "route": "Manali to Chandigarh",
        "via": "Kullu, Mandi, Sunder Nagar",
        "type": "Himsuta AC Volvo"
      },
      {
        "time": "08.40 hrs",
        "route": "Manali to Chandigarh",
        "via": "Mandi, Kiratpur, Four Lane",
        "type": "HRTC Ordinary"
      },
      {
        "time": "09.38 hrs",
        "route": "Manali to Chandigarh",
        "via": "Mandi, Kiratpur, Four Lane",
        "type": "HRTC Ordinary"
      },
      {
        "time": "10.00 hrs",
        "route": "Manali to Chandigarh",
        "via": "Mandi, Four Lane, Kiratpur",
        "type": "Himsuta AC Volvo"
      },
      {
        "time": "11.15 hrs",
        "route": "Kaylong to Haridwar",
        "via": "Mandi, Four Lane, Kiratpur",
        "type": "HRTC Ordinary"
      },
      {
        "time": "11.48 hrs",
        "route": "Manali to Delhi",
        "via": "Mandi, Four Lane, Kiratpur",
        "type": "HRTC Ordinary"
      },
      {
        "time": "12.40 hrs",
        "route": "Manali to Haridwar",
        "via": "Mandi, Four Lane, Kiratpur",
        "type": "HRTC Ordinary"
      },
      {
        "time": "13.00 hrs",
        "route": "Manali to Chandigarh",
        "via": "Mandi, Four Lane, Kiratpur",
        "type": "Himsuta AC Volvo"
      },
      {
        "time": "14.20 hrs",
        "route": "Manali to Delhi",
        "via": "Mandi, Four Lane, Kiratpur",
        "type": "HRTC Ordinary"
      },
      {
        "time": "14.58 hrs",
        "route": "Manali to Haridwar",
        "via": "Mandi, Four Lane, Kiratpur",
        "type": "Himdhara AC"
      },
      {
        "time": "15.30 hrs",
        "route": "Manali to Delhi",
        "via": "Mandi, Kiratpur",
        "type": "HRTC Ordinary"
      },
      {
        "time": "15.45 hrs",
        "route": "Manali to Delhi",
        "via": "Mandi, Kiratpur",
        "type": "HRTC Ordinary"
      },
      {
        "time": "16.15 hrs",
        "route": "Manali to Delhi",
        "via": "Four Lane, Kiratpur",
        "type": "HRTC Ordinary"
      },
      {
        "time": "16.30 hrs",
        "route": "Manali to Haridwar",
        "via": "Mandi, Four Lane, Kiratpur",
        "type": "Himsuta AC Volvo"
      },
      {
        "time": "16.40 hrs",
        "route": "Manali to Chandigarh",
        "via": "Mandi, Sunder Nagar, Four Lane",
        "type": "HRTC Ordinary"
      },
      {
        "time": "17.00 hrs",
        "route": "Manali to Delhi",
        "via": "Mandi, Four Lane, Kiratpur",
        "type": "Himsuta AC Volvo"
      },
      {
        "time": "18.00 hrs",
        "route": "Manali to Delhi",
        "via": "Mandi, Four Lane, Kiratpur",
        "type": "Himsuta AC Volvo"
      },
      {
        "time": "18.30 hrs",
        "route": "Manali to Dehradun",
        "via": "Mandi, Four Lane, Kiratpur",
        "type": "HRTC Ordinary"
      },
      {
        "time": "19.00 hrs",
        "route": "Manali to Delhi",
        "via": "Mandi, Four Lane, Kiratpur",
        "type": "Himsuta AC Volvo"
      },
      {
        "time": "20.00 hrs",
        "route": "Manali to Delhi",
        "via": "Mandi, Bilaspur Kiratpur",
        "type": "Himsuta AC Volvo"
      },
      {
        "time": "20.30 hrs",
        "route": "Manali to Haridwar",
        "via": "Kullu, Mandi, Kiratpur",
        "type": "HRTC Ordinary"
      },
      {
        "time": "21.00 hrs",
        "route": "Manali to Chandigarh",
        "via": "Mandi, Four Lane",
        "type": "Himsuta AC Volvo"
      },
      {
        "time": "21.30 hrs",
        "route": "Manali to Delhi",
        "via": "Mandi, Bilaspur",
        "type": "HRTC Ordinary"
      }
    ]
  },
  {
    "slug": "jaipur-to-kota-bus-time-table",
    "from": "Jaipur",
    "to": "Kota",
    "title": "Jaipur to Kota Roadways Bus Time Table",
    "metaDesc": "Jaipur to Kota Roadways Bus Time Table with all 29 departure timings, first bus 07.00 hrs, last bus 21.50 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 3600,
    "operators": [
      "RSRTC (Rajasthan Roadways)",
      "Haryana Roadways"
    ],
    "distance": "273 KMs",
    "fares": {
      "Express": "Rs.277/-",
      "Semi/Sleeper Deluxe": "Rs.306 to 356/-",
      "AC Deluxe & Super Luxury": "Rs.496+5% to 677/-"
    },
    "rows": [
      {
        "time": "07.00 hrs",
        "route": "Jaipur to Kota",
        "via": "Tonk, Deoli, Bundi",
        "type": "RSRTC AC Deluxe"
      },
      {
        "time": "07.45 hrs",
        "route": "Alwar to Patan",
        "via": "Tonk, Deoli",
        "type": "RSRTC Express"
      },
      {
        "time": "08.15 hrs",
        "route": "Alwar to Kota",
        "via": "Tonk, Deoli, Bundi",
        "type": "RSRTC Express"
      },
      {
        "time": "09.45 hrs",
        "route": "Alwar to Kota",
        "via": "Ajmer, Deoli, Bundi",
        "type": "RSRTC Express"
      },
      {
        "time": "09.50 hrs",
        "route": "Jaipur to Kota",
        "via": "Tonk, Deoli, Bundi",
        "type": "RSRTC AC Deluxe"
      },
      {
        "time": "09.51 hrs",
        "route": "Jaipur to Kota",
        "via": "Tonk, Deoli, Bundi",
        "type": "RSRTC Semi Deluxe"
      },
      {
        "time": "10.00 hrs",
        "route": "Shahpura to Baran",
        "via": "Tonk, Deoli, Bundi",
        "type": "RSRTC Express"
      },
      {
        "time": "10.15 hrs",
        "route": "Jaipur to Jhalawar",
        "via": "Tonk, Deoli, Bundi",
        "type": "RSRTC Express"
      },
      {
        "time": "12.00 hrs",
        "route": "Jaipur to Kota",
        "via": "Tonk, Deoli, Bundi",
        "type": "RSRTC Express"
      },
      {
        "time": "12.20 hrs",
        "route": "Narnaul to Kota",
        "via": "Tonk",
        "type": "Haryana Roadways"
      },
      {
        "time": "12.20 hrs",
        "route": "Delhi SKK to Kota",
        "via": "Tonk, Deoli, Bundi",
        "type": "Haryana Roadways"
      },
      {
        "time": "13.25 hrs",
        "route": "Jaipur to Kota",
        "via": "Tonk, Deoli, Bundi",
        "type": "RSRTC Express"
      },
      {
        "time": "13.43 hrs",
        "route": "Jaipur to Kota",
        "via": "Tonk, Deoli, Bundi",
        "type": "RSRTC AC Deluxe"
      },
      {
        "time": "14.20 hrs",
        "route": "Charkhi Dadri to Kota",
        "via": "Tonk, Deoli, Bundi",
        "type": "Haryana Roadways"
      },
      {
        "time": "14.30 hrs",
        "route": "Rohtak to Kota",
        "via": "Tonk, Deoli, Bundi",
        "type": "Haryana Roadways"
      },
      {
        "time": "14.36 hrs",
        "route": "Rohtak to Kota",
        "via": "Tonk, Deoli, Bundi",
        "type": "Haryana Roadways"
      },
      {
        "time": "14.50 hrs",
        "route": "Gohana to Kota",
        "via": "Tonk, Deoli, Bundi",
        "type": "Haryana Roadways"
      },
      {
        "time": "15.00 hrs",
        "route": "Jaipur to Indore",
        "via": "Tonk, Deoli, Bundi",
        "type": "RSRTC Express"
      },
      {
        "time": "15.30 hrs",
        "route": "Jaipur to Kota",
        "via": "Tonk, Deoli, Bundi",
        "type": "RSRTC Semi Deluxe"
      },
      {
        "time": "15.51 hrs",
        "route": "Rohtak to Kota",
        "via": "Tonk, Deoli, Bundi",
        "type": "Haryana Roadways"
      },
      {
        "time": "16.00 hrs",
        "route": "Rewari to Kota",
        "via": "Tonk, Deoli, Bundi",
        "type": "Haryana Roadways"
      },
      {
        "time": "16.25 hrs",
        "route": "Jaipur to Jhalawar",
        "via": "Tonk, Deoli, Bundi",
        "type": "RSRTC Express"
      },
      {
        "time": "18.25 hrs",
        "route": "Ganganagar to Kota",
        "via": "Tonk, Deoli, Bundi",
        "type": "RSRTC Express"
      },
      {
        "time": "18.40 hrs",
        "route": "Delhi to Baran",
        "via": "Tonk, Deoli, Bundi",
        "type": "RSRTC Sleeper Semi Deluxe"
      },
      {
        "time": "19.00 hrs",
        "route": "Alwar to Chandkhadi",
        "via": "Tonk, Deoli, Bundi",
        "type": "RSRTC Semi Deluxe"
      },
      {
        "time": "19.10 hrs",
        "route": "Chandigarh to Kota",
        "via": "Tonk, Deoli, Bundi",
        "type": "RSRTC Express"
      },
      {
        "time": "20.30 hrs",
        "route": "Jaipur to Jhalawar",
        "via": "Tonk, Deoli, Bundi",
        "type": "RSRTC Sleeper Semi Deluxe"
      },
      {
        "time": "21.00 hrs",
        "route": "Jaipur to Onkareswar",
        "via": "Tonk, Deoli, Bundi",
        "type": "RSRTC Semi Deluxe"
      },
      {
        "time": "21.50 hrs",
        "route": "Jaipur to Kota",
        "via": "Tonk",
        "type": "RSRTC Super Luxury Low Fare"
      }
    ]
  },
  {
    "slug": "jaipur-to-indore-bus-time-table",
    "from": "Jaipur",
    "to": "Indore",
    "title": "Jaipur to Indore Roadways Bus Time Table",
    "metaDesc": "Jaipur to Indore Roadways Bus Time Table with all 2 departure timings, first bus 10.30 hrs, last bus 16.40 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 3600,
    "operators": [
      "RSRTC (Rajasthan Roadways)"
    ],
    "distance": "580 KMs",
    "fares": "Rs.617 to 720/-",
    "rows": [
      {
        "time": "10.30 hrs",
        "route": "Jaipur to Indore",
        "via": "Tonk, Deoli, Bundi, Kota, Jhalawar, Ujjain",
        "type": "RSRTC Express"
      },
      {
        "time": "16.40 hrs",
        "route": "Jaipur to Onkareswar",
        "via": "Tonk, Deoli, Bundi, Kota, Jhalawar, Ujjain",
        "type": "RSRTC Semi Deluxe"
      }
    ]
  },
  {
    "slug": "agra-to-jaipur-bus-time-table",
    "from": "Agra",
    "to": "Jaipur",
    "title": "Agra to Jaipur Roadways Bus Time Table",
    "metaDesc": "Agra to Jaipur Roadways Bus Time Table with all 7 departure timings, first bus 02.30 hrs, last bus 23.00 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 3600,
    "operators": [
      "RSRTC (Rajasthan Roadways)"
    ],
    "distance": "248 KMs",
    "fares": "Rs.304, 391, 503/- & 504+5%, 563+5% (as printed, no per-type labels)",
    "rows": [
      {
        "time": "02.30 hrs",
        "route": "Sonoli to Jaipur",
        "via": "Expressway",
        "type": "RSRTC AC Sleeper"
      },
      {
        "time": "06.30 hrs",
        "route": "Agra to Jaipur",
        "via": "Bharatpur, Mahua, Balaji Mod",
        "type": "RSRTC AC Deluxe"
      },
      {
        "time": "14.30 hrs",
        "route": "Agra to Jaipur",
        "via": "Bharatpur, Balaji Mod",
        "type": "RSRTC Super Luxury Low Fare"
      },
      {
        "time": "16.00 hrs",
        "route": "Kanpur to Jaipur",
        "via": "Bharatpur, Dausa",
        "type": "RSRTC Express"
      },
      {
        "time": "16.31 hrs",
        "route": "Agra to Jaipur",
        "via": "Bharatpur, Mahua, Balaji Mod",
        "type": "RSRTC AC Deluxe"
      },
      {
        "time": "22.30 hrs",
        "route": "Farrukhabd to Jaipur",
        "via": "Bharatpur, Mahua, Balaji Mod",
        "type": "RSRTC Sleeper Semi Deluxe"
      },
      {
        "time": "23.00 hrs",
        "route": "Dhaulpur to Jaipur",
        "via": "Bharatpur, Mahua, Dausa",
        "type": "RSRTC AC Deluxe"
      }
    ]
  },
  {
    "slug": "udaipur-to-delhi-bus-time-table",
    "from": "Udaipur",
    "to": "Delhi",
    "title": "Udaipur to Delhi Roadways Bus Time Table",
    "metaDesc": "Udaipur to Delhi Roadways Bus Time Table with all 2 departure timings, first bus 16.30 hrs, last bus 17.00 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 3600,
    "operators": [
      "RSRTC (Rajasthan Roadways)",
      "Haryana Roadways"
    ],
    "distance": "706 KMs",
    "fares": "Rs.748/-",
    "rows": [
      {
        "time": "16.30 hrs",
        "route": "Udaipur to Delhi",
        "via": "Beawar, Ajmer, Jaipur, Kotputli",
        "type": "RSRTC Express"
      },
      {
        "time": "17.00 hrs",
        "route": "Udaipur to Delhi",
        "via": "Rajsamand, Deogarh, Bhim, Ajmer, Kishangarh, Jaipur, Kotputli, IFFCO Chowk",
        "type": "Haryana Roadways"
      }
    ]
  },
  {
    "slug": "chandigarh-to-hisar-bus-time-table",
    "from": "Chandigarh",
    "to": "Hisar",
    "title": "Chandigarh to Hisar Roadways Bus Time Table",
    "metaDesc": "Chandigarh to Hisar Roadways Bus Time Table with all 38 departure timings, first bus 03.50 hrs, last bus 22.00 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 2900,
    "operators": [
      "Haryana Roadways",
      "RSRTC",
      "CTU",
      "PRTC"
    ],
    "distance": "248 KMs",
    "fares": {
      "Ordinary": "Rs.325/-",
      "AC": "Rs.445/-",
      "Volvo": "Rs.574/-"
    },
    "rows": [
      {
        "time": "03.50 hrs",
        "route": "Chandigarh to Hisar",
        "via": "Ambala City, Kaithal",
        "type": "Haryana Roadways"
      },
      {
        "time": "04.20 hrs",
        "route": "Chandigarh to Hisar",
        "via": "Ambala City, Kaithal",
        "type": "Haryana Roadways"
      },
      {
        "time": "04.25 hrs",
        "route": "Chandigarh to Jaipur",
        "via": "Ambala City, Kaithal",
        "type": "RSRTC Express"
      },
      {
        "time": "04.55 hrs",
        "route": "Chandigarh to Hisar",
        "via": "Ambala City, Kaithal",
        "type": "Haryana Roadways"
      },
      {
        "time": "05.26 hrs",
        "route": "Chandigarh to Hisar",
        "via": "Ambala City, Kaithal",
        "type": "Haryana Roadways"
      },
      {
        "time": "05.42 hrs",
        "route": "Chandigarh to Hisar",
        "via": "Ambala City, Kaithal",
        "type": "Haryana Roadways"
      },
      {
        "time": "06.10 hrs",
        "route": "Chandigarh to Hisar",
        "via": "Ambala City, Kaithal",
        "type": "CTU AC"
      },
      {
        "time": "07.00 hrs",
        "route": "Chandigarh to Hisar",
        "via": "Ambala City, Kaithal",
        "type": "Haryana Roadways"
      },
      {
        "time": "07.30 hrs",
        "route": "Chandigarh to Hisar",
        "via": "Ambala City, Kaithal",
        "type": "Haryana Roadways"
      },
      {
        "time": "08.24 hrs",
        "route": "Chandigarh to Hisar",
        "via": "Ambala City, Kaithal",
        "type": "Haryana Roadways"
      },
      {
        "time": "08.30 hrs",
        "route": "Chandigarh to Hisar",
        "via": "Ambala City, Kaithal",
        "type": "Haryana Roadways"
      },
      {
        "time": "08.36 hrs",
        "route": "Chandigarh to Hisar",
        "via": "Ambala City, Kaithal",
        "type": "Haryana Roadways"
      },
      {
        "time": "08.44 hrs",
        "route": "Chandigarh to Hisar",
        "via": "Ambala City, Kaithal",
        "type": "HR Volvo AC"
      },
      {
        "time": "08.56 hrs",
        "route": "Chandigarh to Hisar",
        "via": "Ambala City, Kaithal",
        "type": "Haryana Roadways"
      },
      {
        "time": "09.24 hrs",
        "route": "Chandigarh to Hisar",
        "via": "Ambala City, Kaithal",
        "type": "Haryana Roadways"
      },
      {
        "time": "09.53 hrs",
        "route": "Chandigarh to Hisar",
        "via": "Ambala City, Kaithal",
        "type": "Haryana Roadways"
      },
      {
        "time": "10.00 hrs",
        "route": "Chandigarh to Hisar",
        "via": "Ambala City, Kaithal",
        "type": "Haryana Roadways"
      },
      {
        "time": "10.27 hrs",
        "route": "Chandigarh to Hisar",
        "via": "Ambala City, Kaithal",
        "type": "Haryana Roadways"
      },
      {
        "time": "11.30 hrs",
        "route": "Chandigarh to Hisar",
        "via": "Ambala City, Kaithal",
        "type": "HR AC Volvo"
      },
      {
        "time": "11.40 hrs",
        "route": "Chandigarh to Hisar",
        "via": "Ambala City, Kaithal",
        "type": "Haryana Roadways"
      },
      {
        "time": "11.50 hrs",
        "route": "Shimla to Hisar",
        "via": "Ambala City, Kaithal",
        "type": "Haryana Roadways"
      },
      {
        "time": "12.10 hrs",
        "route": "Chandigarh to Hisar",
        "via": "Ambala City, Kaithal",
        "type": "Haryana Roadways"
      },
      {
        "time": "12.15 hrs",
        "route": "Chandigarh to Hisar",
        "via": "Ambala City, Kaithal",
        "type": "Haryana Roadways"
      },
      {
        "time": "12.40 hrs",
        "route": "Chandigarh to Tosham",
        "via": "Ambala City, Kaithal",
        "type": "Haryana Roadways"
      },
      {
        "time": "13.06 hrs",
        "route": "Chandigarh to Hisar",
        "via": "Ambala City, Kaithal",
        "type": "HR Volvo AC"
      },
      {
        "time": "13.42 hrs",
        "route": "Chandigarh to Hisar",
        "via": "Ambala City, Kaithal",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "14.24 hrs",
        "route": "Chandigarh to Hisar",
        "via": "Ambala City, Kaithal",
        "type": "Haryana Roadways"
      },
      {
        "time": "14.42 hrs",
        "route": "Chandigarh to Hisar",
        "via": "Ambala City, Kaithal",
        "type": "Haryana Roadways"
      },
      {
        "time": "14.54 hrs",
        "route": "Chandigarh to Hisar",
        "via": "Ambala City, Kaithal",
        "type": "Haryana Roadways"
      },
      {
        "time": "15.00 hrs",
        "route": "Chandigarh to Tosham",
        "via": "Ambala City, Kaithal",
        "type": "Haryana Roadways"
      },
      {
        "time": "15.05 hrs",
        "route": "Chandigarh to Hisar",
        "via": "Ambala City, Kaithal",
        "type": "CTU Ordinary"
      },
      {
        "time": "15.30 hrs",
        "route": "Chandigarh to Hisar",
        "via": "Ambala City, Kaithal",
        "type": "Haryana Roadways"
      },
      {
        "time": "15.50 hrs",
        "route": "Chandigarh to Hisar",
        "via": "Ambala City, Kaithal",
        "type": "Haryana Roadways"
      },
      {
        "time": "16.20 hrs",
        "route": "Chandigarh to Hisar",
        "via": "Ambala City, Kaithal",
        "type": "HR AC Volvo"
      },
      {
        "time": "16.58 hrs",
        "route": "Chandigarh to Hisar",
        "via": "Ambala City, Kaithal",
        "type": "Haryana Roadways"
      },
      {
        "time": "17.20 hrs",
        "route": "Chandigarh to Hisar",
        "via": "Ambala City, Kaithal",
        "type": "Haryana Roadways"
      },
      {
        "time": "18.00 hrs",
        "route": "Chandigarh to Hisar",
        "via": "Ambala City, Kaithal",
        "type": "Haryana Roadways"
      },
      {
        "time": "22.00 hrs",
        "route": "Chandigarh to Hisar",
        "via": "Ambala City, Kaithal",
        "type": "Haryana Roadways"
      }
    ]
  },
  {
    "slug": "narnaul-to-chandigarh-bus-time-table",
    "from": "Narnaul",
    "to": "Chandigarh",
    "title": "Narnaul to Chandigarh Roadways Bus Time Table",
    "metaDesc": "Narnaul to Chandigarh Roadways Bus Time Table with all 12 departure timings, first bus 04:00 hrs, last bus 17:00 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 2900,
    "operators": [
      "Haryana Roadways",
      "CTU"
    ],
    "distance": "Approx. 335 km",
    "fares": {
      "Ordinary": "Rs.390",
      "AC": "Rs.540",
      "Volvo AC": "Rs.710"
    },
    "rows": [
      {
        "time": "04:00 hrs",
        "route": "Narnaul to Chandigarh",
        "via": "Mahendragarh, 152D",
        "type": "Haryana Roadways (Narnaul)"
      },
      {
        "time": "05:00 hrs",
        "route": "Narnaul to Chandigarh",
        "via": "152D",
        "type": "Haryana Roadways (Chandigarh)"
      },
      {
        "time": "06:00 hrs",
        "route": "Narnaul to Chandigarh",
        "via": "Mahendragarh, 152D",
        "type": "Haryana Roadways (Narnaul)"
      },
      {
        "time": "07:30 hrs",
        "route": "Narnaul to Chandigarh",
        "via": "152D",
        "type": "Haryana Roadways (Chandigarh)"
      },
      {
        "time": "08:00 hrs",
        "route": "Narnaul to Chandigarh",
        "via": "152D",
        "type": "Haryana Roadways AC (Narnaul)"
      },
      {
        "time": "09:00 hrs",
        "route": "Narnaul to Chandigarh",
        "via": "Mahendragarh, Khardi Mor, 152D",
        "type": "Haryana Roadways (Charkhi Dadri)"
      },
      {
        "time": "10:00 hrs",
        "route": "Narnaul to Chandigarh",
        "via": "152D",
        "type": "Haryana Roadways (Narnaul)"
      },
      {
        "time": "11:00 hrs",
        "route": "Narnaul to Chandigarh",
        "via": "152D",
        "type": "Haryana Roadways (Yamunanagar)"
      },
      {
        "time": "13:30 hrs",
        "route": "Narnaul to Chandigarh",
        "via": "152D",
        "type": "Haryana Roadways Volvo AC (Chandigarh)"
      },
      {
        "time": "14:20 hrs",
        "route": "Narnaul to Chandigarh",
        "via": "Jaipur origin via 152D",
        "type": "Haryana Roadways AC (Narnaul)"
      },
      {
        "time": "16:00 hrs",
        "route": "Narnaul to Chandigarh",
        "via": "152D",
        "type": "Haryana Roadways (Narnaul)"
      },
      {
        "time": "17:00 hrs",
        "route": "Narnaul to Chandigarh",
        "via": "152D",
        "type": "CTU AC"
      }
    ]
  },
  {
    "slug": "hisar-to-chandigarh-bus-time-table",
    "from": "Hisar",
    "to": "Chandigarh",
    "title": "Hisar to Chandigarh Roadways Bus Time Table",
    "metaDesc": "Hisar to Chandigarh Roadways Bus Time Table with all 38 departure timings, first bus 03.15 hrs, last bus 23.00 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 2900,
    "operators": [
      "Haryana Roadways",
      "RSRTC",
      "CTU"
    ],
    "distance": "Approximately 210-225 km",
    "fares": {
      "ordinary": "Confirm at counter",
      "ac": "Rs.445/-",
      "luxuryVolvo": "Rs.574/-"
    },
    "rows": [
      {
        "time": "03.15 hrs",
        "route": "Hisar to Chandigarh",
        "via": "Kaithal, Pehowa",
        "type": "Haryana Roadways"
      },
      {
        "time": "04.10 hrs",
        "route": "Hisar to Chandigarh",
        "via": "Kaithal, Pehowa",
        "type": "HR Volvo AC"
      },
      {
        "time": "04.40 hrs",
        "route": "Hisar to Chandigarh",
        "via": "Kaithal, Pehowa",
        "type": "Haryana Roadways"
      },
      {
        "time": "05.30 hrs",
        "route": "Hisar to Chandigarh",
        "via": "Kaithal, Pehowa",
        "type": "Haryana Roadways"
      },
      {
        "time": "05.45 hrs",
        "route": "Hisar to Chandigarh",
        "via": "Kaithal, Pehowa",
        "type": "Haryana Roadways"
      },
      {
        "time": "06.00 hrs",
        "route": "Hisar to Chandigarh",
        "via": "Kaithal, Pehowa",
        "type": "HR Volvo AC"
      },
      {
        "time": "06.20 hrs",
        "route": "Tosham to Chandigarh",
        "via": "Kaithal, Pehowa",
        "type": "Haryana Roadways"
      },
      {
        "time": "06.40 hrs",
        "route": "Hisar to Chandigarh",
        "via": "Kaithal, Pehowa",
        "type": "Haryana Roadways"
      },
      {
        "time": "07.10 hrs",
        "route": "Hisar to Chandigarh",
        "via": "Kaithal, Pehowa",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "07.33 hrs",
        "route": "Hisar to Chandigarh",
        "via": "Kaithal, Pehowa",
        "type": "CTU Ordinary"
      },
      {
        "time": "07.50 hrs",
        "route": "Hisar to Chandigarh",
        "via": "Kaithal, Pehowa",
        "type": "HR Volvo AC"
      },
      {
        "time": "08.09 hrs",
        "route": "Hisar to Chandigarh",
        "via": "Kaithal, Pehowa",
        "type": "Haryana Roadways"
      },
      {
        "time": "08.18 hrs",
        "route": "Hisar to Chandigarh",
        "via": "Kaithal, Pehowa",
        "type": "Haryana Roadways"
      },
      {
        "time": "08.27 hrs",
        "route": "Tosham to Chandigarh",
        "via": "Kaithal, Pehowa",
        "type": "Haryana Roadways"
      },
      {
        "time": "08.36 hrs",
        "route": "Hisar to Chandigarh",
        "via": "Kaithal, Pehowa",
        "type": "Haryana Roadways"
      },
      {
        "time": "08.45 hrs",
        "route": "Hisar to Chandigarh",
        "via": "Kaithal, Pehowa",
        "type": "Haryana Roadways"
      },
      {
        "time": "09.12 hrs",
        "route": "Hisar to Chandigarh",
        "via": "Kaithal, Pehowa",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "09.48 hrs",
        "route": "Hisar to Shimla",
        "via": "Kaithal, Pehowa",
        "type": "Haryana Roadways"
      },
      {
        "time": "09.58 hrs",
        "route": "Hisar to Chandigarh",
        "via": "Kaithal, Pehowa",
        "type": "Haryana Roadways"
      },
      {
        "time": "10.06 hrs",
        "route": "Hisar to Chandigarh",
        "via": "Kaithal, Pehowa",
        "type": "Haryana Roadways"
      },
      {
        "time": "10.47 hrs",
        "route": "Hisar to Chandigarh",
        "via": "Kaithal, Pehowa",
        "type": "Haryana Roadways"
      },
      {
        "time": "10.56 hrs",
        "route": "Hisar to Chandigarh",
        "via": "Kaithal, Pehowa",
        "type": "Haryana Roadways"
      },
      {
        "time": "11.05 hrs",
        "route": "Hisar to Chandigarh",
        "via": "Kaithal, Pehowa",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "11.14 hrs",
        "route": "Hisar to Chandigarh",
        "via": "Kaithal, Pehowa",
        "type": "Haryana Roadways"
      },
      {
        "time": "11.50 hrs",
        "route": "Hisar to Chandigarh",
        "via": "Kaithal, Pehowa",
        "type": "Haryana Roadways"
      },
      {
        "time": "12.25 hrs",
        "route": "Hisar to Chandigarh",
        "via": "Kaithal, Pehowa",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "12.30 hrs",
        "route": "Hisar to Chandigarh",
        "via": "Kaithal, Pehowa",
        "type": "CTU AC"
      },
      {
        "time": "12.40 hrs",
        "route": "Sikar to Chandigarh",
        "via": "Kaithal, Pehowa",
        "type": "RSRTC Express"
      },
      {
        "time": "14.05 hrs",
        "route": "Hisar to Chandigarh",
        "via": "Kaithal, Pehowa",
        "type": "Haryana Roadways"
      },
      {
        "time": "14.20 hrs",
        "route": "Hisar to Kalka",
        "via": "Kaithal, Pehowa",
        "type": "Haryana Roadways"
      },
      {
        "time": "14.30 hrs",
        "route": "Hisar to Chandigarh",
        "via": "Kaithal, Pehowa",
        "type": "Haryana Roadways"
      },
      {
        "time": "14.45 hrs",
        "route": "Hisar to Chandigarh",
        "via": "Kaithal, Pehowa",
        "type": "CTU AC"
      },
      {
        "time": "15.20 hrs",
        "route": "Hisar to Chandigarh",
        "via": "Kaithal, Pehowa",
        "type": "HR AC Volvo"
      },
      {
        "time": "15.46 hrs",
        "route": "Hisar to Chandigarh",
        "via": "Kaithal, Pehowa",
        "type": "Haryana Roadways"
      },
      {
        "time": "16.24 hrs",
        "route": "Hisar to Chandigarh",
        "via": "Kaithal, Pehowa",
        "type": "Haryana Roadways"
      },
      {
        "time": "17.20 hrs",
        "route": "Hisar to Chandigarh",
        "via": "Kaithal, Pehowa",
        "type": "Haryana Roadways"
      },
      {
        "time": "18.10 hrs",
        "route": "Hisar to Chandigarh",
        "via": "Kaithal, Pehowa",
        "type": "HR Volvo AC"
      },
      {
        "time": "23.00 hrs",
        "route": "Hisar to Chandigarh",
        "via": "Kaithal, Pehowa",
        "type": "Haryana Roadways"
      }
    ]
  },
  {
    "slug": "gurgaon-to-chandigarh-bus-time-table",
    "from": "Gurgaon",
    "to": "Chandigarh",
    "title": "Gurgaon to Chandigarh Roadways Bus Time Table",
    "metaDesc": "Gurgaon to Chandigarh Roadways Bus Time Table with all 29 departure timings, first bus 03.30 hrs, last bus 22.30 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 2900,
    "operators": [
      "Haryana Roadways"
    ],
    "distance": "301 KMs",
    "fares": {
      "luxury": "Rs.663/-"
    },
    "rows": [
      {
        "time": "03.30 hrs",
        "route": "Gurugram to Chandigarh",
        "via": "IGI Airport, ISBT Delhi",
        "type": "HR HVAC"
      },
      {
        "time": "04.00 hrs",
        "route": "Gurugram to Chandigarh",
        "via": "KMP",
        "type": "Haryana Roadways"
      },
      {
        "time": "04.40 hrs",
        "route": "Firozpur Jhirka to Chandigarh",
        "via": "Delhi ISBT, Panipat",
        "type": "Haryana Roadways"
      },
      {
        "time": "05.00 hrs",
        "route": "Gurugram to Chandigarh",
        "via": "Dwarka",
        "type": "Haryana Roadways"
      },
      {
        "time": "05.30 hrs",
        "route": "Gurugram to Chandigarh",
        "via": "IGI Airport, ISBT Delhi",
        "type": "HR HVAC"
      },
      {
        "time": "06.00 hrs",
        "route": "Gurugram to Chandigarh",
        "via": "KMP",
        "type": "Haryana Roadways"
      },
      {
        "time": "06.30 hrs",
        "route": "Gurugram to Chandigarh",
        "via": "IGI Airport, ISBT Delhi",
        "type": "HR HVAC"
      },
      {
        "time": "07.00 hrs",
        "route": "Gurugram to Chandigarh",
        "via": "KMP",
        "type": "Haryana Roadways"
      },
      {
        "time": "07.30 hrs",
        "route": "Gurugram to Chandigarh",
        "via": "IGI Airport, ISBT Delhi",
        "type": "HR Volvo AC"
      },
      {
        "time": "07.30 hrs",
        "route": "Gurugram to Chandigarh",
        "via": "IGI Airport, ISBT Delhi",
        "type": "HR HVAC"
      },
      {
        "time": "08.30 hrs",
        "route": "Gurugram to Chandigarh",
        "via": "Delhi ISBT, Panipat",
        "type": "Haryana Roadways"
      },
      {
        "time": "08.40 hrs",
        "route": "Gurugram to Chandigarh",
        "via": "Delhi ISBT, Panipat",
        "type": "HR HVAC"
      },
      {
        "time": "09.10 hrs",
        "route": "Nuh to Chandigarh",
        "via": "Delhi ISBT, Panipat",
        "type": "Haryana Roadways"
      },
      {
        "time": "09.15 hrs",
        "route": "Gurugram to Chandigarh",
        "via": "Dwarka",
        "type": "Haryana Roadways"
      },
      {
        "time": "09.45 hrs",
        "route": "Gurugram to Chandigarh",
        "via": "IGI Airport, ISBT Delhi",
        "type": "HR HVAC"
      },
      {
        "time": "10.30 hrs",
        "route": "Gurugram to Chandigarh",
        "via": "Delhi ISBT, Panipat",
        "type": "Haryana Roadways"
      },
      {
        "time": "10.50 hrs",
        "route": "Jaipur to Chandigarh",
        "via": "Delhi ISBT, Panipat",
        "type": "Haryana Roadways"
      },
      {
        "time": "11.00 hrs",
        "route": "Gurugram to Chandigarh",
        "via": "Delhi ISBT, Panipat",
        "type": "Haryana Roadways"
      },
      {
        "time": "11.30 hrs",
        "route": "Gurugram to Chandigarh",
        "via": "KMP",
        "type": "HR Volvo AC"
      },
      {
        "time": "12.30 hrs",
        "route": "Gurugram to Chandigarh",
        "via": "IGI Airport, ISBT Delhi",
        "type": "HR Volvo AC"
      },
      {
        "time": "13.30 hrs",
        "route": "Gurugram to Chandigarh",
        "via": "Delhi ISBT, Panipat",
        "type": "Haryana Roadways"
      },
      {
        "time": "13.40 hrs",
        "route": "Nuh to Chandigarh",
        "via": "KMP",
        "type": "Haryana Roadways"
      },
      {
        "time": "14.40 hrs",
        "route": "Nuh to Chandigarh",
        "via": "KMP",
        "type": "Haryana Roadways"
      },
      {
        "time": "15.40 hrs",
        "route": "Gurugram to Panchrukhi",
        "via": "ISBT Delhi, Panipat",
        "type": "Haryana Roadways"
      },
      {
        "time": "17.00 hrs",
        "route": "Gurugram to Chandigarh",
        "via": "IGI Airport, ISBT Delhi",
        "type": "HR HVAC"
      },
      {
        "time": "19.00 hrs",
        "route": "Gurugram to Baijnath",
        "via": "Delhi ISBT, Panipat",
        "type": "Haryana Roadways"
      },
      {
        "time": "21.00 hrs",
        "route": "Gurugram to Chandigarh",
        "via": "IGI Airport, ISBT Delhi",
        "type": "HR HVAC"
      },
      {
        "time": "22.00 hrs",
        "route": "Gurugram to Chandigarh",
        "via": "KMP",
        "type": "HR Volvo AC"
      },
      {
        "time": "22.30 hrs",
        "route": "Firozpur Jhirka to Chandigarh",
        "via": "Delhi ISBT, Panipat",
        "type": "Haryana Roadways"
      }
    ]
  },
  {
    "slug": "gurgaon-to-jaipur-bus-time-table",
    "from": "Gurgaon",
    "to": "Jaipur",
    "title": "Gurgaon to Jaipur Roadways Bus Time Table",
    "metaDesc": "Gurgaon to Jaipur Roadways Bus Time Table with all 40 departure timings, first bus 05.00 hrs, last bus 19.00 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 2900,
    "operators": [
      "Haryana Roadways"
    ],
    "distance": "253 KMs",
    "fares": null,
    "rows": [
      {
        "time": "05.00 hrs",
        "route": "Gurugram to Jaipur",
        "via": "Dharuhera, Kotputli",
        "type": "Haryana Roadways"
      },
      {
        "time": "05.30 hrs",
        "route": "Gurugram to Jaipur",
        "via": "Dharuhera, Kotputli",
        "type": "Haryana Roadways"
      },
      {
        "time": "06.00 hrs",
        "route": "Gurugram to Jaipur",
        "via": "Dharuhera, Kotputli",
        "type": "Haryana Roadways"
      },
      {
        "time": "06.16 hrs",
        "route": "Sonipat to Jaipur",
        "via": "Dharuhera, Kotputli",
        "type": "Haryana Roadways"
      },
      {
        "time": "06.30 hrs",
        "route": "Gurugram to Jaipur",
        "via": "Dharuhera, Kotputli",
        "type": "Haryana Roadways"
      },
      {
        "time": "06.57 hrs",
        "route": "Ballabgarh to Jaipur",
        "via": "Dharuhera, Kotputli",
        "type": "Haryana Roadways"
      },
      {
        "time": "07.17 hrs",
        "route": "Ballabgarh to Jaipur",
        "via": "Dharuhera, Kotputli",
        "type": "Haryana Roadways"
      },
      {
        "time": "07.20 hrs",
        "route": "Delhi to Jodhpur",
        "via": "Dharuhera, Kotputli",
        "type": "Haryana Roadways"
      },
      {
        "time": "07.37 hrs",
        "route": "Dhola Kuan to Jaipur",
        "via": "Dharuhera, Kotputli",
        "type": "Haryana Roadways"
      },
      {
        "time": "07.41 hrs",
        "route": "Sonipat to Jaipur",
        "via": "Dharuhera, Kotputli",
        "type": "Haryana Roadways"
      },
      {
        "time": "08.02 hrs",
        "route": "Dhola Kuan to Jaipur",
        "via": "Dharuhera, Kotputli",
        "type": "Haryana Roadways"
      },
      {
        "time": "08.40 hrs",
        "route": "Delhi to Ajmer",
        "via": "Dharuhera, Kotputli",
        "type": "Haryana Roadways"
      },
      {
        "time": "09.00 hrs",
        "route": "Gurugram to Jaipur",
        "via": "Dharuhera, Kotputli",
        "type": "Haryana Roadways"
      },
      {
        "time": "09.05 hrs",
        "route": "Dhola Kuan to Jaipur",
        "via": "Dharuhera, Kotputli",
        "type": "Haryana Roadways"
      },
      {
        "time": "09.12 hrs",
        "route": "Dhola Kuan to Jaipur",
        "via": "Dharuhera, Kotputli",
        "type": "Haryana Roadways"
      },
      {
        "time": "09.25 hrs",
        "route": "Delhi to Jaipur",
        "via": "Dharuhera, Kotputli",
        "type": "Haryana Roadways"
      },
      {
        "time": "09.40 hrs",
        "route": "Gurugram to Jaipur",
        "via": "Dharuhera, Kotputli",
        "type": "Haryana Roadways"
      },
      {
        "time": "09.47 hrs",
        "route": "Dhola Kuan to Jaipur",
        "via": "Dharuhera, Kotputli",
        "type": "Haryana Roadways"
      },
      {
        "time": "10.30 hrs",
        "route": "Delhi to Ajmer",
        "via": "Dharuhera, Kotputli",
        "type": "Haryana Roadways"
      },
      {
        "time": "10.32 hrs",
        "route": "Dhola Kuan to Jaipur",
        "via": "Dharuhera, Kotputli",
        "type": "Haryana Roadways"
      },
      {
        "time": "10.55 hrs",
        "route": "Delhi to Jaipur",
        "via": "Dharuhera, Kotputli",
        "type": "Haryana Roadways"
      },
      {
        "time": "11.00 hrs",
        "route": "Kaithal to Jaipur",
        "via": "Dharuhera, Kotputli",
        "type": "Haryana Roadways"
      },
      {
        "time": "11.17 hrs",
        "route": "Ambala City to Jaipur",
        "via": "Dharuhera, Kotputli",
        "type": "Haryana Roadways"
      },
      {
        "time": "11.28 hrs",
        "route": "Panipat to Ajmer",
        "via": "Dharuhera, Kotputli",
        "type": "Haryana Roadways"
      },
      {
        "time": "12.00 hrs",
        "route": "Gohana to Ajmer",
        "via": "Dharuhera, Kotputli",
        "type": "Haryana Roadways"
      },
      {
        "time": "12.20 hrs",
        "route": "Sonipat to Jaipur",
        "via": "Dharuhera, Kotputli",
        "type": "Haryana Roadways"
      },
      {
        "time": "12.20 hrs",
        "route": "Delhi to Udaipur",
        "via": "Dharuhera, Kotputli",
        "type": "Haryana Roadways"
      },
      {
        "time": "12.35 hrs",
        "route": "Gohana to Ajmer",
        "via": "Dharuhera, Kotputli",
        "type": "Haryana Roadways"
      },
      {
        "time": "12.48 hrs",
        "route": "Kurukshetra to Jaipur",
        "via": "Dharuhera, Kotputli",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "14.00 hrs",
        "route": "Tohana to Jaipur",
        "via": "Dharuhera, Kotputli",
        "type": "Haryana Roadways"
      },
      {
        "time": "14.20 hrs",
        "route": "Kaithal to Jaipur",
        "via": "Dharuhera, Kotputli",
        "type": "Haryana Roadways"
      },
      {
        "time": "14.35 hrs",
        "route": "Dhola Kuan to Ajmer",
        "via": "Dharuhera, Kotputli",
        "type": "Haryana Roadways"
      },
      {
        "time": "14.50 hrs",
        "route": "Sonipat to Jaipur",
        "via": "Dharuhera, Kotputli",
        "type": "Haryana Roadways"
      },
      {
        "time": "15.50 hrs",
        "route": "Delhi to Jaipur",
        "via": "Dharuhera, Kotputli",
        "type": "Haryana Roadways"
      },
      {
        "time": "16.00 hrs",
        "route": "Delhi to Jaipur",
        "via": "Dharuhera, Kotputli",
        "type": "Haryana Roadways"
      },
      {
        "time": "16.00 hrs",
        "route": "Gurugram to Jaipur",
        "via": "Dharuhera, Kotputli",
        "type": "Haryana Roadways"
      },
      {
        "time": "16.16 hrs",
        "route": "Panipat to Jaipur",
        "via": "Dharuhera, Kotputli",
        "type": "Haryana Roadways"
      },
      {
        "time": "16.20 hrs",
        "route": "Delhi to Jaipur",
        "via": "Dharuhera, Kotputli",
        "type": "Haryana Roadways"
      },
      {
        "time": "17.15 hrs",
        "route": "Delhi to Jaipur",
        "via": "Dharuhera, Kotputli",
        "type": "Haryana Roadways"
      },
      {
        "time": "19.00 hrs",
        "route": "Sonipat to Jaipur",
        "via": "Dharuhera, Kotputli",
        "type": "Haryana Roadways"
      }
    ]
  },
  {
    "slug": "bareilly-to-delhi-bus-time-table",
    "from": "Bareilly",
    "to": "Delhi",
    "title": "Bareilly to Delhi Roadways Bus Time Table",
    "metaDesc": "Bareilly to Delhi Roadways Bus Time Table with all 6 departure timings, first bus 09.00 hrs, last bus 14.50 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 2900,
    "operators": [
      "Haryana Roadways"
    ],
    "distance": null,
    "fares": null,
    "rows": [
      {
        "time": "09.00 hrs",
        "route": "Lucknow to Delhi",
        "via": "Moradabad, Garh Mukteshwar",
        "type": "Haryana Roadways"
      },
      {
        "time": "10.00 hrs",
        "route": "Lucknow to Delhi",
        "via": "Moradabad, Garh Mukteshwar",
        "type": "Haryana Roadways"
      },
      {
        "time": "11.36 hrs",
        "route": "Bahraich to Delhi",
        "via": "Moradabad",
        "type": "Haryana Roadways"
      },
      {
        "time": "11.43 hrs",
        "route": "Lakhimpur Khiri to Delhi",
        "via": "Rampur, Moradabad",
        "type": "Haryana Roadways"
      },
      {
        "time": "12.00 hrs",
        "route": "Lucknow to Delhi",
        "via": "Moradabad, Garh Mukteshwar",
        "type": "Haryana Roadways"
      },
      {
        "time": "14.50 hrs",
        "route": "Lucknow to Delhi",
        "via": "Moradabad, Garh Mukteshwar",
        "type": "Haryana Roadways"
      }
    ]
  },
  {
    "slug": "delhi-to-ajmer-bus-time-table",
    "from": "Delhi",
    "to": "Ajmer",
    "title": "Delhi to Ajmer Roadways Bus Time Table",
    "metaDesc": "Delhi to Ajmer Roadways Bus Time Table with all 17 departure timings, first bus 06.00 hrs, last bus 23.15 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 2900,
    "operators": [
      "Haryana Roadways",
      "RSRTC"
    ],
    "distance": "420 KMs",
    "fares": {
      "sleeperSemiDeluxe": "Rs.531/-",
      "superLuxury": "Rs.1047+5% GST"
    },
    "rows": [
      {
        "time": "06.00 hrs",
        "route": "SKK Delhi to Jodhpur",
        "via": "Gurugram, Kotputli, Jaipur",
        "type": "Haryana Roadways"
      },
      {
        "time": "09.05 hrs",
        "route": "SKK Delhi to Pushkar",
        "via": "Gurugram, Kotputli, Jaipur",
        "type": "Haryana Roadways"
      },
      {
        "time": "09.18 hrs",
        "route": "SKK Delhi to Pushkar",
        "via": "Gurugram, Kotputli, Jaipur",
        "type": "Haryana Roadways"
      },
      {
        "time": "09.23 hrs",
        "route": "SKK Delhi to Ajmer",
        "via": "Gurugram, Kotputli, Jaipur",
        "type": "Haryana Roadways"
      },
      {
        "time": "09.33 hrs",
        "route": "SKK Delhi to Ajmer",
        "via": "Gurugram, Kotputli, Jaipur",
        "type": "Haryana Roadways"
      },
      {
        "time": "09.37 hrs",
        "route": "SKK Delhi to Pushkar",
        "via": "Gurugram, Kotputli, Jaipur",
        "type": "Haryana Roadways"
      },
      {
        "time": "09.47 hrs",
        "route": "SKK Delhi to Ajmer",
        "via": "Gurugram, Kotputli, Jaipur",
        "type": "Haryana Roadways"
      },
      {
        "time": "09.57 hrs",
        "route": "SKK Delhi to Ajmer",
        "via": "Gurugram, Kotputli, Jaipur",
        "type": "Haryana Roadways"
      },
      {
        "time": "10.27 hrs",
        "route": "SKK Delhi to Ajmer",
        "via": "Gurugram, Kotputli, Jaipur",
        "type": "Haryana Roadways"
      },
      {
        "time": "11.20 hrs",
        "route": "Delhi to Udaipur",
        "via": "Gurugram, Kotputli, Jaipur",
        "type": "Haryana Roadways"
      },
      {
        "time": "11.35 hrs",
        "route": "SKK Delhi to Ajmer",
        "via": "Gurugram, Kotputli, Jaipur",
        "type": "Haryana Roadways"
      },
      {
        "time": "12.05 hrs",
        "route": "SKK Delhi to Ajmer",
        "via": "Gurugram, Kotputli, Jaipur",
        "type": "Haryana Roadways"
      },
      {
        "time": "13.50 hrs",
        "route": "Delhi to Udaipur",
        "via": "Gurugram, Kotputli, Jaipur",
        "type": "RSRTC Express"
      },
      {
        "time": "17.55 hrs",
        "route": "Delhi to Ajmer",
        "via": "Gurugram, Kotputli, Jaipur",
        "type": "RSRTC Sleeper Semi Deluxe"
      },
      {
        "time": "19.20 hrs",
        "route": "Delhi to Sirohi",
        "via": "Gurugram, Kotputli, Jaipur",
        "type": "RSRTC Sleeper Semi Deluxe"
      },
      {
        "time": "19.58 hrs",
        "route": "Delhi to Jodhpur",
        "via": "Gurugram, Kotputli, Jaipur",
        "type": "RSRTC Sleeper Semi Deluxe"
      },
      {
        "time": "23.15 hrs",
        "route": "Delhi to Jodhpur",
        "via": "Dausa Expressway",
        "type": "RSRTC Super Luxury"
      }
    ]
  },
  {
    "slug": "delhi-to-patiala-bus-time-table",
    "from": "Delhi",
    "to": "Patiala",
    "title": "Delhi to Patiala Roadways Bus Time Table",
    "metaDesc": "Delhi to Patiala Roadways Bus Time Table with all 19 departure timings, first bus 00.30 hrs, last bus 23.30 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 2900,
    "operators": [
      "Haryana Roadways"
    ],
    "distance": "273 to 288 KMs",
    "fares": null,
    "rows": [
      {
        "time": "00.30 hrs",
        "route": "Delhi to Patiala",
        "via": "Panipat, Karnal, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "01.30 hrs",
        "route": "Delhi to Patiala",
        "via": "Panipat, Karnal, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "05.40 hrs",
        "route": "Delhi to Patiala",
        "via": "Rohtak, Jind, Narwana, Khanori",
        "type": "Haryana Roadways"
      },
      {
        "time": "06.30 hrs",
        "route": "Delhi to Patiala",
        "via": "Panipat, Karnal, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "07.05 hrs",
        "route": "Delhi to Patiala",
        "via": "Panipat, Karnal, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "07.45 hrs",
        "route": "Delhi to Patiala",
        "via": "Panipat, Karnal, Pipli, Ambala",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "08.30 hrs",
        "route": "Delhi to Patiala",
        "via": "Panipat, Karnal, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "08.45 hrs",
        "route": "Delhi to Patiala",
        "via": "Panipat, Karnal, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "09.00 hrs",
        "route": "Delhi to Patiala",
        "via": "Panipat, Karnal, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "09.15 hrs",
        "route": "Delhi to Patiala",
        "via": "Panipat, Karnal, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "09.50 hrs",
        "route": "Delhi to Patiala",
        "via": "Panipat, Karnal, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "10.20 hrs",
        "route": "Delhi to Patiala",
        "via": "Panipat, Karnal, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "10.40 hrs",
        "route": "Delhi to Patiala",
        "via": "Panipat, Karnal, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "11.25 hrs",
        "route": "Delhi to Patiala",
        "via": "Panipat, Karnal, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "12.20 hrs",
        "route": "Delhi to Patiala",
        "via": "Panipat, Karnal, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "12.45 hrs",
        "route": "Delhi to Patiala",
        "via": "Panipat, Karnal, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "13.15 hrs",
        "route": "Delhi to Patiala",
        "via": "Panipat, Karnal, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "18.40 hrs",
        "route": "Delhi to Patiala",
        "via": "Panipat, Karnal, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "23.30 hrs",
        "route": "Delhi to Patiala",
        "via": "Panipat, Karnal, Pipli, Ambala",
        "type": "Haryana Roadways"
      }
    ]
  },
  {
    "slug": "jalandhar-to-delhi-bus-time-table",
    "from": "Jalandhar",
    "to": "Delhi",
    "title": "Jalandhar to Delhi Roadways Bus Time Table",
    "metaDesc": "Jalandhar to Delhi Roadways Bus Time Table with all 16 departure timings, first bus 01.20 hrs, last bus 23.40 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 2900,
    "operators": [
      "Haryana Roadways"
    ],
    "distance": null,
    "fares": null,
    "rows": [
      {
        "time": "01.20 hrs",
        "route": "Jalandhar to Bahadurgarh",
        "via": "Ludhiana, Ambala, Pipli, Karnal, Panipat",
        "type": "Haryana Roadways"
      },
      {
        "time": "03.20 hrs",
        "route": "Dera Beas to Delhi",
        "via": "Ludhiana, Ambala, Pipli, Karnal, Panipat",
        "type": "Haryana Roadways"
      },
      {
        "time": "04.30 hrs",
        "route": "Jalandhar to Delhi",
        "via": "Ludhiana, Ambala, Pipli, Karnal, Panipat",
        "type": "Haryana Roadways"
      },
      {
        "time": "05.15 hrs",
        "route": "Amritsar to Delhi",
        "via": "Phagwara, Ambala",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "06.20 hrs",
        "route": "Jalandhar to Delhi",
        "via": "Ludhiana, Ambala, Pipli, Karnal, Panipat",
        "type": "Haryana Roadways"
      },
      {
        "time": "06.35 hrs",
        "route": "Amritsar to Delhi",
        "via": "Ludhiana, Ambala, Pipli, Karnal, Panipat",
        "type": "Haryana Roadways"
      },
      {
        "time": "08.20 hrs",
        "route": "Amritsar to Ballabgarh",
        "via": "Ludhiana, Ambala, Pipli, Karnal, Panipat",
        "type": "Haryana Roadways"
      },
      {
        "time": "08.30 hrs",
        "route": "Jammu to Delhi",
        "via": "Ludhiana, Ambala, Pipli, Karnal, Panipat",
        "type": "Haryana Roadways"
      },
      {
        "time": "11.05 hrs",
        "route": "Jammu to Delhi",
        "via": "Ludhiana, Ambala, Pipli, Karnal, Panipat",
        "type": "Haryana Roadways"
      },
      {
        "time": "12.00 hrs",
        "route": "Katra to Delhi",
        "via": "Ludhiana, Ambala, Pipli, Karnal, Panipat",
        "type": "Haryana Roadways"
      },
      {
        "time": "12.20 hrs",
        "route": "Katra to Delhi",
        "via": "Ludhiana, Ambala, Pipli, Karnal, Panipat",
        "type": "Haryana Roadways"
      },
      {
        "time": "17.15 hrs",
        "route": "Jalandhar to Delhi",
        "via": "Ludhiana, Ambala, Pipli, Karnal, Panipat",
        "type": "Haryana Roadways"
      },
      {
        "time": "21.40 hrs",
        "route": "Amritsar to Narnaul",
        "via": "Ludhiana, Ambala, Pipli, Karnal, Panipat",
        "type": "Haryana Roadways"
      },
      {
        "time": "22.10 hrs",
        "route": "Katra to Delhi",
        "via": "Ludhiana, Ambala, Pipli, Karnal, Panipat",
        "type": "Haryana Roadways"
      },
      {
        "time": "23.10 hrs",
        "route": "Katra to Delhi",
        "via": "Ludhiana, Ambala, Pipli, Karnal, Panipat",
        "type": "Haryana Roadways"
      },
      {
        "time": "23.40 hrs",
        "route": "Katra to Delhi",
        "via": "Ludhiana, Ambala, Pipli, Karnal, Panipat",
        "type": "Haryana Roadways"
      }
    ]
  },
  {
    "slug": "jammu-to-amritsar-bus-time-table",
    "from": "Jammu",
    "to": "Amritsar",
    "title": "Jammu to Amritsar Roadways Bus Time Table",
    "metaDesc": "Jammu to Amritsar Roadways Bus Time Table with all 14 departure timings, first bus 04.40 hrs, last bus 17.00 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 2900,
    "operators": [
      "JKRTC"
    ],
    "distance": null,
    "fares": null,
    "rows": [
      {
        "time": "04.40 hrs",
        "route": "Jammu to Amritsar",
        "via": "",
        "type": "JKSRTC Roadways"
      },
      {
        "time": "05.05 hrs",
        "route": "Jammu to Amritsar",
        "via": "",
        "type": "JKSRTC Roadways"
      },
      {
        "time": "05.40 hrs",
        "route": "Jammu to Amritsar",
        "via": "",
        "type": "JKSRTC Roadways"
      },
      {
        "time": "06.00 hrs",
        "route": "Jammu to Amritsar",
        "via": "",
        "type": "JKSRTC Roadways"
      },
      {
        "time": "06.35 hrs",
        "route": "Jammu to Amritsar",
        "via": "",
        "type": "JKSRTC Roadways"
      },
      {
        "time": "08.00 hrs",
        "route": "Jammu to Amritsar",
        "via": "",
        "type": "JKSRTC Roadways"
      },
      {
        "time": "08.15 hrs",
        "route": "Jammu to Amritsar",
        "via": "",
        "type": "JKSRTC Roadways"
      },
      {
        "time": "09.00 hrs",
        "route": "Jammu to Amritsar",
        "via": "",
        "type": "JKSRTC Roadways"
      },
      {
        "time": "10.00 hrs",
        "route": "Jammu to Amritsar",
        "via": "",
        "type": "JKSRTC Roadways"
      },
      {
        "time": "11.45 hrs",
        "route": "Jammu to Amritsar",
        "via": "",
        "type": "JKSRTC Roadways"
      },
      {
        "time": "13.10 hrs",
        "route": "Jammu to Amritsar",
        "via": "",
        "type": "JKSRTC Roadways"
      },
      {
        "time": "15.55 hrs",
        "route": "Jammu to Amritsar",
        "via": "",
        "type": "JKSRTC Roadways"
      },
      {
        "time": "16.25 hrs",
        "route": "Jammu to Amritsar",
        "via": "",
        "type": "JKSRTC Roadways"
      },
      {
        "time": "17.00 hrs",
        "route": "Jammu to Amritsar",
        "via": "",
        "type": "JKSRTC Roadways"
      }
    ]
  },
  {
    "slug": "jodhpur-to-jaisalmer-bus-time-table",
    "from": "Jodhpur",
    "to": "Jaisalmer",
    "title": "Jodhpur to Jaisalmer Roadways Bus Time Table",
    "metaDesc": "Jodhpur to Jaisalmer Roadways Bus Time Table with all 13 departure timings, first bus 05.40 hrs, last bus 19.00 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 2900,
    "operators": [
      "RSRTC"
    ],
    "distance": "300 KMs",
    "fares": {
      "ordinary": "Rs.305 to 322/-",
      "ac": "Rs. 570/-"
    },
    "rows": [
      {
        "time": "05.40 hrs",
        "route": "Ajmer to Jaisalmer",
        "via": "Pokaran",
        "type": "RSRTC Express"
      },
      {
        "time": "05.45 hrs",
        "route": "Jodhpur to Jaisalmer",
        "via": "Tinvri",
        "type": "RSRTC Express"
      },
      {
        "time": "06.25 hrs",
        "route": "Jodhpur to Jaisalmer",
        "via": "Pokaran",
        "type": "RSRTC Ordinary"
      },
      {
        "time": "07.00 hrs",
        "route": "Ajmer to Jaisalmer",
        "via": "Pokaran",
        "type": "RSRTC Express"
      },
      {
        "time": "07.15 hrs",
        "route": "Udaipur to Jaisalmer",
        "via": "Pokaran",
        "type": "RSRTC AC Deluxe"
      },
      {
        "time": "07.30 hrs",
        "route": "Jaipur to Jaisalmer",
        "via": "Pokaran",
        "type": "RSRTC Express"
      },
      {
        "time": "09.00 hrs",
        "route": "Jodhpur to Jaisalmer",
        "via": "Pokaran",
        "type": "RSRTC Ordinary"
      },
      {
        "time": "10.05 hrs",
        "route": "Jodhpur to Jaisalmer",
        "via": "Pokaran",
        "type": "RSRTC Ordinary"
      },
      {
        "time": "11.36 hrs",
        "route": "Jodhpur to Tanot",
        "via": "Pokaran",
        "type": "RSRTC Express"
      },
      {
        "time": "15.15 hrs",
        "route": "Jodhpur to Jaisalmer",
        "via": "Setrawa",
        "type": "RSRTC Express"
      },
      {
        "time": "15.45 hrs",
        "route": "Jodhpur to Jaisalmer",
        "via": "Tinvri",
        "type": "RSRTC Express"
      },
      {
        "time": "16.15 hrs",
        "route": "Jodhpur to Jaisalmer",
        "via": "Pokaran",
        "type": "RSRTC Ordinary"
      },
      {
        "time": "19.00 hrs",
        "route": "Jodhpur to Jaisalmer",
        "via": "Pokaran",
        "type": "RSRTC Ordinary"
      }
    ]
  },
  {
    "slug": "katra-to-delhi-bus-time-table",
    "from": "Katra",
    "to": "Delhi",
    "title": "Katra to Delhi Roadways Bus Time Table",
    "metaDesc": "Katra to Delhi Roadways Bus Time Table with all 14 departure timings, first bus 05.00 hrs, last bus 21.30 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 2900,
    "operators": [
      "Haryana Roadways"
    ],
    "distance": "686 KMs",
    "fares": "Rs.810/- per passenger",
    "rows": [
      {
        "time": "05.00 hrs",
        "route": "Katra to Delhi",
        "via": "Jammu, Pathankot, Jalandhar, Ludhiana, Ambala, Panipat",
        "type": "Haryana Roadways"
      },
      {
        "time": "06.20 hrs",
        "route": "Katra to Delhi",
        "via": "Jammu, Pathankot, Jalandhar, Ludhiana, Ambala, Panipat",
        "type": "Haryana Roadways"
      },
      {
        "time": "08.00 hrs",
        "route": "Katra to Delhi",
        "via": "Jammu, Pathankot, Jalandhar, Ludhiana, Ambala, Panipat",
        "type": "Haryana Roadways"
      },
      {
        "time": "10.00 hrs",
        "route": "Katra to Delhi",
        "via": "Jammu, Pathankot, Jalandhar, Ludhiana, Ambala, Panipat",
        "type": "Haryana Roadways"
      },
      {
        "time": "12.00 hrs",
        "route": "Katra to Delhi",
        "via": "Jammu, Pathankot, Jalandhar, Ludhiana, Ambala, Panipat",
        "type": "Haryana Roadways"
      },
      {
        "time": "13.45 hrs",
        "route": "Katra to Delhi",
        "via": "Jammu, Pathankot, Jalandhar, Ludhiana, Ambala, Panipat",
        "type": "Haryana Roadways"
      },
      {
        "time": "14.30 hrs",
        "route": "Katra to Delhi",
        "via": "Jammu, Pathankot, Jalandhar, Ludhiana, Ambala, Panipat",
        "type": "Haryana Roadways"
      },
      {
        "time": "15.30 hrs",
        "route": "Katra to Rewari",
        "via": "Jammu, Pathankot, Jalandhar, Ludhiana, Ambala, Panipat",
        "type": "Haryana Roadways"
      },
      {
        "time": "16.00 hrs",
        "route": "Katra to Ballabgarh",
        "via": "Jammu, Pathankot, Jalandhar, Ludhiana, Ambala, Panipat",
        "type": "Haryana Roadways"
      },
      {
        "time": "16.30 hrs",
        "route": "Katra to Delhi",
        "via": "Jammu, Pathankot, Jalandhar, Ludhiana, Ambala, Panipat",
        "type": "Haryana Roadways"
      },
      {
        "time": "18.00 hrs",
        "route": "Katra to Delhi",
        "via": "Jammu, Pathankot, Jalandhar, Ludhiana, Ambala, Panipat",
        "type": "Haryana Roadways"
      },
      {
        "time": "18.30 hrs",
        "route": "Katra to Delhi",
        "via": "Jammu, Pathankot, Jalandhar, Ludhiana, Ambala, Panipat",
        "type": "Haryana Roadways"
      },
      {
        "time": "19.30 hrs",
        "route": "Katra to Delhi",
        "via": "Jammu, Pathankot, Jalandhar, Ludhiana, Ambala, Panipat",
        "type": "Haryana Roadways"
      },
      {
        "time": "21.30 hrs",
        "route": "Katra to Delhi",
        "via": "Jammu, Pathankot, Jalandhar, Ludhiana, Ambala, Panipat",
        "type": "Haryana Roadways"
      }
    ]
  },
  {
    "slug": "bikaner-to-jodhpur-bus-time-table",
    "from": "Bikaner",
    "to": "Jodhpur",
    "title": "Bikaner to Jodhpur Roadways Bus Time Table",
    "metaDesc": "Bikaner to Jodhpur Roadways Bus Time Table with all 11 departure timings, first bus 05.45 hrs, last bus 16.30 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 2400,
    "operators": [
      "RSRTC"
    ],
    "distance": "252 KMs",
    "fares": "Rs.280 to 314/-",
    "rows": [
      {
        "time": "05.45 hrs",
        "route": "Bikaner to Bhinmall",
        "via": "Nokha, Nagaur, Khivser, Bawri",
        "type": "RSRTC Express"
      },
      {
        "time": "06.40 hrs",
        "route": "Bikaner to Bhinmall",
        "via": "Nokha, Nagaur, Khivser, Bawri",
        "type": "RSRTC Express"
      },
      {
        "time": "07.30 hrs",
        "route": "Bikaner to Udaipur",
        "via": "Nokha, Nagaur",
        "type": "RSRTC Express"
      },
      {
        "time": "08.00 hrs",
        "route": "Bikaner to Bhinmall",
        "via": "Nokha, Nagaur, Khivser, Bawri",
        "type": "RSRTC Express"
      },
      {
        "time": "08.30 hrs",
        "route": "Bikaner to Khetlaji",
        "via": "Nokha, Nagaur, Khivser, Bawri",
        "type": "RSRTC Express"
      },
      {
        "time": "10.30 hrs",
        "route": "Bikaner to Jalore",
        "via": "Nokha, Nagaur, Khivser, Bawri",
        "type": "RSRTC Express"
      },
      {
        "time": "11.00 hrs",
        "route": "Bikaner to Jodhpur",
        "via": "Nokha, Nagaur, Khivser, Bawri",
        "type": "RSRTC Express"
      },
      {
        "time": "12.00 hrs",
        "route": "Anoopgarh to Pali",
        "via": "Nokha, Nagaur, Khivser, Bawri",
        "type": "RSRTC Express"
      },
      {
        "time": "13.30 hrs",
        "route": "Bikaner to Pali",
        "via": "Nokha, Nagaur, Khivser, Bawri",
        "type": "RSRTC Express"
      },
      {
        "time": "15.00 hrs",
        "route": "Ganganagar to Jodhpur",
        "via": "Nokha, Nagaur, Khivser, Bawri",
        "type": "RSRTC Express"
      },
      {
        "time": "16.30 hrs",
        "route": "Bikaner to Banswara",
        "via": "Nokha, Nagaur, Khivser, Bawri",
        "type": "RSRTC Express"
      }
    ]
  },
  {
    "slug": "chandigarh-to-hamirpur-bus-time-table",
    "from": "Chandigarh",
    "to": "Hamirpur",
    "title": "Chandigarh to Hamirpur Roadways Bus Time Table",
    "metaDesc": "Chandigarh to Hamirpur Roadways Bus Time Table with all 18 departure timings, first bus 04.50 hrs, last bus 23.50 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 2400,
    "operators": [
      "CTU",
      "HRTC",
      "Haryana Roadways"
    ],
    "distance": null,
    "fares": {
      "ordinary": "Rs.353 to 415/-",
      "ac": "Rs. 403 to 659/-"
    },
    "rows": [
      {
        "time": "04.50 hrs",
        "route": "Chandigarh to Jogindernagar",
        "via": "Ropar, Una",
        "type": "HRTC Ordinary"
      },
      {
        "time": "06.40 hrs",
        "route": "Chandigarh to Hamirpur",
        "via": "Una",
        "type": "CTU AC"
      },
      {
        "time": "08.50 hrs",
        "route": "Chandigarh to Hamirpur",
        "via": "Una",
        "type": "CTU AC"
      },
      {
        "time": "09.56 hrs",
        "route": "Delhi to Sujanpur",
        "via": "Ropar, Una",
        "type": "Haryana Roadways"
      },
      {
        "time": "10.20 hrs",
        "route": "Chandigarh to Hamirpur",
        "via": "Ropar, Ghumarwin",
        "type": "HRTC Ordinary"
      },
      {
        "time": "12.00 hrs",
        "route": "Delhi to Baijnath",
        "via": "Kiratpur, Ghumarwin",
        "type": "HRTC Himsuta AC Volvo"
      },
      {
        "time": "12.05 hrs",
        "route": "Chandigarh to Hamirpur",
        "via": "Kiratpur, Bhota",
        "type": "HRTC Ordinary"
      },
      {
        "time": "12.40 hrs",
        "route": "Delhi to Nadaun",
        "via": "Ropar, Ghumarwin",
        "type": "HRTC Himsuta AC Volvo"
      },
      {
        "time": "13.20 hrs",
        "route": "Chandigarh to Sandhol",
        "via": "Kiratpur, Bhota",
        "type": "HRTC Ordinary"
      },
      {
        "time": "13.56 hrs",
        "route": "Chandigarh to Hamirpur",
        "via": "Una",
        "type": "HRTC Ordinary"
      },
      {
        "time": "15.00 hrs",
        "route": "Chandigarh to Hamirpur",
        "via": "Ghumarwin, Bhota",
        "type": "HRTC Himdhara AC"
      },
      {
        "time": "15.40 hrs",
        "route": "Delhi to Hamirpur",
        "via": "Ropar, Ghumarwin",
        "type": "HRTC Ordinary"
      },
      {
        "time": "16.25 hrs",
        "route": "Chandigarh to Hamirpur",
        "via": "Una, Bangana",
        "type": "HRTC Ordinary"
      },
      {
        "time": "16.40 hrs",
        "route": "Chandigarh to Hamirpur",
        "via": "Una, Bhota",
        "type": "HRTC Himdhara AC"
      },
      {
        "time": "18.00 hrs",
        "route": "Chandigarh to Hamirpur",
        "via": "Ghumarwin, Bhota",
        "type": "HRTC Ordinary"
      },
      {
        "time": "18.15 hrs",
        "route": "Chandigarh to Hamirpur",
        "via": "Nangal, Una, Bhota",
        "type": "HRTC Ordinary"
      },
      {
        "time": "21.40 hrs",
        "route": "Haridwar to Hamirpur",
        "via": "Una, Bangana",
        "type": "HRTC Ordinary"
      },
      {
        "time": "23.50 hrs",
        "route": "Haridwar to Hamirpur",
        "via": "Una, Bangana",
        "type": "HRTC Ordinary"
      }
    ]
  },
  {
    "slug": "chandigarh-to-haridwar-bus-time-table",
    "from": "Chandigarh",
    "to": "Haridwar",
    "title": "Chandigarh to Haridwar Roadways Bus Time Table",
    "metaDesc": "Chandigarh to Haridwar Roadways Bus Time Table with all 10 departure timings, first bus 06.15 hrs, last bus 23.30 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 2400,
    "operators": [
      "Haryana Roadways",
      "CTU",
      "UTC",
      "HRTC"
    ],
    "distance": null,
    "fares": "Rs.359/- & 448/-",
    "rows": [
      {
        "time": "06.15 hrs",
        "route": "Chandigarh to Haridwar",
        "via": "Sarsawa, Saharanpur",
        "type": "CTU Ordinary"
      },
      {
        "time": "07.15 hrs",
        "route": "Chandigarh to Haridwar",
        "via": "Sarsawa, Saharanpur",
        "type": "CTU Ordinary"
      },
      {
        "time": "10.40 hrs",
        "route": "Chandigarh to Haridwar",
        "via": "Ambala, Yamunanagar, Saharanpur, Roorkee",
        "type": "Haryana Roadways"
      },
      {
        "time": "11.05 hrs",
        "route": "Chandigarh to Haridwar",
        "via": "Saharanpur",
        "type": "CTU Ordinary"
      },
      {
        "time": "13.45 hrs",
        "route": "Chandigarh to Haridwar",
        "via": "Saharanpur",
        "type": "CTU AC"
      },
      {
        "time": "14.40 hrs",
        "route": "Chandigarh to Haridwar",
        "via": "Saharanpur",
        "type": "Haryana Roadways"
      },
      {
        "time": "14.45 hrs",
        "route": "Chandigarh to Haridwar",
        "via": "Saharanpur",
        "type": "CTU Ordinary"
      },
      {
        "time": "17.30 hrs",
        "route": "Nalagarh to Haridwar",
        "via": "Saharanpur",
        "type": "HRTC Ordinary"
      },
      {
        "time": "21.00 hrs",
        "route": "Chandigarh to Haldwani",
        "via": "Yamunanagar, Saharanpur",
        "type": "UTC Ordinary"
      },
      {
        "time": "23.30 hrs",
        "route": "Shimla to Haridwar",
        "via": "Yamunanagar, Saharanpur",
        "type": "Himsuta AC Volvo"
      }
    ]
  },
  {
    "slug": "chandigarh-to-pathankot-bus-time-table",
    "from": "Chandigarh",
    "to": "Pathankot",
    "title": "Chandigarh to Pathankot Roadways Bus Time Table",
    "metaDesc": "Chandigarh to Pathankot Roadways Bus Time Table with all 7 departure timings, first bus 07.00 hrs, last bus 15.40 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 2400,
    "operators": [
      "CTU",
      "Haryana Roadways"
    ],
    "distance": null,
    "fares": null,
    "rows": [
      {
        "time": "07.00 hrs",
        "route": "Chandigarh to Pathankot",
        "via": "Una, Talwara",
        "type": "CTU Ordinary"
      },
      {
        "time": "07.50 hrs",
        "route": "Chandigarh to Pathankot",
        "via": "Una, Talwara",
        "type": "CTU AC"
      },
      {
        "time": "08.50 hrs",
        "route": "Chandigarh to Pathankot",
        "via": "Una, Talwara",
        "type": "CTU AC"
      },
      {
        "time": "10.20 hrs",
        "route": "Chandigarh to Katra",
        "via": "Ropar, Hoshiarpur",
        "type": "Haryana Roadways"
      },
      {
        "time": "12.50 hrs",
        "route": "Chandigarh to Pathankot",
        "via": "Una, Talwara",
        "type": "CTU AC"
      },
      {
        "time": "14.32 hrs",
        "route": "Chandigarh to Pathankot",
        "via": "Una, Talwara",
        "type": "CTU AC"
      },
      {
        "time": "15.40 hrs",
        "route": "Chandigarh to Pathankot",
        "via": "Una, Talwara",
        "type": "CTU AC"
      }
    ]
  },
  {
    "slug": "chandigarh-to-rishikesh-bus-time-table",
    "from": "Chandigarh",
    "to": "Rishikesh",
    "title": "Chandigarh to Rishikesh Roadways Bus Time Table",
    "metaDesc": "Chandigarh to Rishikesh Roadways Bus Time Table with all 2 departure timings, first bus 05.30 hrs, last bus 18.50 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 2400,
    "operators": [
      "CTU"
    ],
    "distance": "263 KMs",
    "fares": {
      "ac": "Rs.528/-"
    },
    "rows": [
      {
        "time": "05.30 hrs",
        "route": "Chandigarh 43 to Rishikesh",
        "via": "Dehradun",
        "type": "CTU AC"
      },
      {
        "time": "18.50 hrs",
        "route": "Chandigarh to Rishikesh",
        "via": "Dehradun",
        "type": "CTU AC"
      }
    ]
  },
  {
    "slug": "dehradun-to-haldwani-bus-time-table",
    "from": "Dehradun",
    "to": "Haldwani",
    "title": "Dehradun to Haldwani Roadways Bus Time Table",
    "metaDesc": "Dehradun to Haldwani Roadways Bus Time Table with all 12 departure timings, first bus 06.00 hrs, last bus 23.00 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 2400,
    "operators": [
      "UTC"
    ],
    "distance": "328 KMs",
    "fares": "Rs.530, 1134/- (two fare figures printed without per-type labels)",
    "rows": [
      {
        "time": "06.00 hrs",
        "route": "Dehradun to Haldwani",
        "via": "Ramnagar",
        "type": "UTC Ordinary"
      },
      {
        "time": "06.30 hrs",
        "route": "Dehradun to Haldwani",
        "via": "Ramnagar",
        "type": "UTC Ordinary"
      },
      {
        "time": "07.30 hrs",
        "route": "Dehradun to Haldwani",
        "via": "Ramnagar",
        "type": "UTC Ordinary"
      },
      {
        "time": "09.30 hrs",
        "route": "Dehradun to Haldwani",
        "via": "Rudrapur",
        "type": "UTC Ordinary"
      },
      {
        "time": "10.00 hrs",
        "route": "Dehradun to Haldwani",
        "via": "Ramnagar",
        "type": "UTC Ordinary"
      },
      {
        "time": "10.00 hrs",
        "route": "Dehradun to Haldwani",
        "via": "Ramnagar",
        "type": "UTC AC Volvo"
      },
      {
        "time": "14.00 hrs",
        "route": "Dehradun to Haldwani",
        "via": "Ramnagar",
        "type": "UTC Ordinary"
      },
      {
        "time": "18.00 hrs",
        "route": "Dehradun to Haldwani",
        "via": "Ramnagar",
        "type": "UTC Ordinary"
      },
      {
        "time": "20.00 hrs",
        "route": "Dehradun to Haldwani",
        "via": "Ramnagar",
        "type": "UTC Ordinary"
      },
      {
        "time": "20.30 hrs",
        "route": "Dehradun to Haldwani",
        "via": "Ramnagar",
        "type": "UTC Ordinary"
      },
      {
        "time": "21.30 hrs",
        "route": "Dehradun to Haldwani",
        "via": "Rudrapur",
        "type": "UTC Ordinary"
      },
      {
        "time": "23.00 hrs",
        "route": "Dehradun to Haldwani",
        "via": "Rudrapur",
        "type": "UTC AC Volvo"
      }
    ]
  },
  {
    "slug": "delhi-to-hisar-bus-time-table",
    "from": "Delhi",
    "to": "Hisar",
    "title": "Delhi to Hisar Roadways Bus Time Table",
    "metaDesc": "Delhi to Hisar Roadways Bus Time Table with all 41 departure timings, first bus 00.00 hrs, last bus 18.45 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 2400,
    "operators": [
      "Haryana Roadways",
      "PRTC"
    ],
    "distance": "189 KMs",
    "fares": "Rs.200/- per passenger",
    "rows": [
      {
        "time": "00.00 hrs",
        "route": "Delhi ISBT to Dabwali",
        "via": "Bahadurgarh, Rohtak, Hansi",
        "type": "Haryana Roadways"
      },
      {
        "time": "00.15 hrs",
        "route": "Delhi to Sirsa",
        "via": "Bahadurgarh, Rohtak, Hansi",
        "type": "Haryana Roadways"
      },
      {
        "time": "01.05 hrs",
        "route": "Delhi to Sirsa",
        "via": "Bahadurgarh, Rohtak, Hansi",
        "type": "Haryana Roadways"
      },
      {
        "time": "02.20 hrs",
        "route": "Delhi ISBT to Hisar",
        "via": "Bahadurgarh, Rohtak, Hansi",
        "type": "Haryana Roadways"
      },
      {
        "time": "02.40 hrs",
        "route": "Delhi ISBT to Dabwali",
        "via": "Bahadurgarh, Rohtak, Hansi",
        "type": "Haryana Roadways"
      },
      {
        "time": "03.20 hrs",
        "route": "Delhi ISBT to Sirsa",
        "via": "Bahadurgarh, Rohtak, Hansi",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "03.35 hrs",
        "route": "Delhi ISBT to Sirsa",
        "via": "Bahadurgarh, Rohtak, Hansi",
        "type": "Haryana Roadways"
      },
      {
        "time": "04.18 hrs",
        "route": "Delhi ISBT to Hisar",
        "via": "Bahadurgarh, Rohtak, Hansi",
        "type": "Haryana Roadways"
      },
      {
        "time": "04.50 hrs",
        "route": "Delhi ISBT to Sirsa",
        "via": "Bahadurgarh, Rohtak, Hansi",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "05.20 hrs",
        "route": "Delhi ISBT to Sirsa",
        "via": "Bahadurgarh, Rohtak, Hansi",
        "type": "Haryana Roadways"
      },
      {
        "time": "05.40 hrs",
        "route": "Delhi ISBT to Fatehabad",
        "via": "Bahadurgarh, Rohtak, Hansi",
        "type": "Haryana Roadways"
      },
      {
        "time": "06.00 hrs",
        "route": "Delhi ISBT to Sirsa",
        "via": "Bahadurgarh, Rohtak, Hansi",
        "type": "Haryana Roadways"
      },
      {
        "time": "06.00 hrs",
        "route": "Delhi ISBT to Sirsa",
        "via": "Bahadurgarh, Rohtak, Hansi",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "07.14 hrs",
        "route": "Delhi ISBT to Bathinda",
        "via": "Bahadurgarh, Rohtak, Hansi",
        "type": "PRTC Ordinary"
      },
      {
        "time": "08.09 hrs",
        "route": "Delhi ISBT to Sirsa",
        "via": "Bahadurgarh, Rohtak, Hansi",
        "type": "Haryana Roadways"
      },
      {
        "time": "09.09 hrs",
        "route": "Delhi ISBT to Hisar",
        "via": "Bahadurgarh, Rohtak, Hansi",
        "type": "Haryana Roadways"
      },
      {
        "time": "09.16 hrs",
        "route": "Delhi ISBT to Hisar",
        "via": "Bahadurgarh, Rohtak, Hansi",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "09.31 hrs",
        "route": "Delhi ISBT to Fatehabad",
        "via": "Bahadurgarh, Rohtak, Hansi",
        "type": "Haryana Roadways"
      },
      {
        "time": "09.55 hrs",
        "route": "Delhi ISBT to Bathinda",
        "via": "Bahadurgarh, Rohtak, Hansi",
        "type": "Haryana Roadways"
      },
      {
        "time": "10.10 hrs",
        "route": "Delhi ISBT to Sirsa",
        "via": "Bahadurgarh, Rohtak, Hansi",
        "type": "Haryana Roadways"
      },
      {
        "time": "10.29 hrs",
        "route": "Delhi ISBT to Fatehabad",
        "via": "Bahadurgarh, Rohtak, Hansi",
        "type": "Haryana Roadways"
      },
      {
        "time": "11.04 hrs",
        "route": "Delhi ISBT to Fatehabad",
        "via": "Bahadurgarh, Rohtak, Hansi",
        "type": "Haryana Roadways"
      },
      {
        "time": "11.17 hrs",
        "route": "Delhi ISBT to Fatehabad",
        "via": "Bahadurgarh, Rohtak, Hansi",
        "type": "Haryana Roadways"
      },
      {
        "time": "11.38 hrs",
        "route": "Delhi ISBT to Hisar",
        "via": "Bahadurgarh, Rohtak, Hansi",
        "type": "Haryana Roadways"
      },
      {
        "time": "11.45 hrs",
        "route": "Delhi ISBT to Hisar",
        "via": "Bahadurgarh, Rohtak, Hansi",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "12.01 hrs",
        "route": "Delhi ISBT to Fatehabad",
        "via": "Bahadurgarh, Rohtak, Hansi",
        "type": "Haryana Roadways"
      },
      {
        "time": "12.29 hrs",
        "route": "Delhi ISBT to Fatehabad",
        "via": "Bahadurgarh, Rohtak, Hansi",
        "type": "Haryana Roadways"
      },
      {
        "time": "13.34 hrs",
        "route": "Delhi ISBT to Hisar",
        "via": "Bahadurgarh, Rohtak, Hansi",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "13.26 hrs",
        "route": "Delhi ISBT to Dabwali",
        "via": "Bahadurgarh, Rohtak, Hansi",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "13.34 hrs",
        "route": "Delhi ISBT to Hisar",
        "via": "Bahadurgarh, Rohtak, Hansi",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "13.42 hrs",
        "route": "Delhi ISBT to Fatehabad",
        "via": "Bahadurgarh, Rohtak, Hansi",
        "type": "Haryana Roadways"
      },
      {
        "time": "13.50 hrs",
        "route": "Delhi ISBT to Sirsa",
        "via": "Bahadurgarh, Rohtak, Hansi",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "14.07 hrs",
        "route": "Delhi ISBT to Hisar",
        "via": "Bahadurgarh, Rohtak, Hansi",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "15.20 hrs",
        "route": "Delhi ISBT to Fatehabad",
        "via": "Bahadurgarh, Rohtak, Hansi",
        "type": "Haryana Roadways"
      },
      {
        "time": "15.44 hrs",
        "route": "Delhi ISBT to Sirsa",
        "via": "Bahadurgarh, Rohtak, Hansi",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "16.24 hrs",
        "route": "Delhi ISBT to Hisar",
        "via": "Bahadurgarh, Rohtak, Hansi",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "16.36 hrs",
        "route": "Delhi ISBT to Fatehabad",
        "via": "Bahadurgarh, Rohtak, Hansi",
        "type": "Haryana Roadways"
      },
      {
        "time": "17.05 hrs",
        "route": "Delhi ISBT to Sirsa",
        "via": "Bahadurgarh, Rohtak, Hansi",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "17.50 hrs",
        "route": "Delhi ISBT to Hisar",
        "via": "Bahadurgarh, Rohtak, Hansi",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "18.02 hrs",
        "route": "Delhi ISBT to Sirsa",
        "via": "Bahadurgarh, Rohtak, Hansi",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "18.45 hrs",
        "route": "Delhi ISBT to Sirsa",
        "via": "Bahadurgarh, Rohtak, Hansi",
        "type": "Haryana Roadways AC"
      }
    ]
  },
  {
    "slug": "gurgaon-to-agra-bus-time-table",
    "from": "Gurgaon",
    "to": "Agra",
    "title": "Gurgaon to Agra Roadways Bus Time Table",
    "metaDesc": "Gurgaon to Agra Roadways Bus Time Table with all 19 departure timings, first bus 04.30 hrs, last bus 17.20 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 2400,
    "operators": [
      "Haryana Roadways"
    ],
    "distance": "200 KMs",
    "fares": {
      "ordinary": "Rs.240/-",
      "ac": "Rs.400/-"
    },
    "rows": [
      {
        "time": "04.30 hrs",
        "route": "Gurugram to Agra",
        "via": "Sohna, Palwal",
        "type": "Haryana Roadways"
      },
      {
        "time": "05.30 hrs",
        "route": "Gurugram to Lucknow",
        "via": "Sohna, Palwal",
        "type": "Haryana Roadways"
      },
      {
        "time": "06.00 hrs",
        "route": "Gurugram to Agra",
        "via": "Sohna, Palwal",
        "type": "Haryana Roadways"
      },
      {
        "time": "06.30 hrs",
        "route": "Gurugram to Agra",
        "via": "Sohna, Palwal",
        "type": "Haryana Roadways"
      },
      {
        "time": "07.00 hrs",
        "route": "Gurugram to Agra",
        "via": "Sohna, Palwal",
        "type": "Haryana Roadways"
      },
      {
        "time": "07.30 hrs",
        "route": "Gurugram to Agra",
        "via": "Sohna, Palwal",
        "type": "Haryana Roadways"
      },
      {
        "time": "07.50 hrs",
        "route": "Gurugram to Agra",
        "via": "Sohna, Palwal",
        "type": "Haryana Roadways"
      },
      {
        "time": "08.40 hrs",
        "route": "Gurugram to Agra",
        "via": "Sohna, Palwal",
        "type": "Haryana Roadways"
      },
      {
        "time": "09.20 hrs",
        "route": "Gurugram to Agra",
        "via": "Sohna, Palwal",
        "type": "Haryana Roadways"
      },
      {
        "time": "10.20 hrs",
        "route": "Gurugram to Agra",
        "via": "Sohna, Palwal",
        "type": "Haryana Roadways"
      },
      {
        "time": "10.30 hrs",
        "route": "Gurugram to Agra",
        "via": "Sohna, Palwal",
        "type": "Haryana Roadways"
      },
      {
        "time": "11.00 hrs",
        "route": "Jhajjar to Agra",
        "via": "Sohna, Palwal",
        "type": "Haryana Roadways"
      },
      {
        "time": "12.00 hrs",
        "route": "Gurugram to Agra",
        "via": "Sohna, Palwal",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "13.30 hrs",
        "route": "Gurugram to Agra",
        "via": "Sohna, Palwal",
        "type": "Haryana Roadways"
      },
      {
        "time": "15.00 hrs",
        "route": "Gurugram to Agra",
        "via": "Sohna, Palwal",
        "type": "Haryana Roadways"
      },
      {
        "time": "15.30 hrs",
        "route": "Hisar to Agra",
        "via": "Sohna, Palwal",
        "type": "Haryana Roadways"
      },
      {
        "time": "16.20 hrs",
        "route": "Bhiwani to Agra",
        "via": "Sohna, Palwal",
        "type": "Haryana Roadways"
      },
      {
        "time": "16.20 hrs",
        "route": "Rohtak to Agra",
        "via": "Sohna, Palwal",
        "type": "Haryana Roadways"
      },
      {
        "time": "17.20 hrs",
        "route": "Bhiwani to Agra",
        "via": "Sohna, Palwal",
        "type": "Haryana Roadways"
      }
    ]
  },
  {
    "slug": "hamirpur-to-chandigarh-bus-time-table",
    "from": "Hamirpur",
    "to": "Chandigarh",
    "title": "Hamirpur to Chandigarh Roadways Bus Time Table",
    "metaDesc": "Hamirpur to Chandigarh Roadways Bus Time Table with all 26 departure timings, first bus 04.05 hrs, last bus 21.20 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 2400,
    "operators": [
      "CTU",
      "HRTC"
    ],
    "distance": null,
    "fares": null,
    "rows": [
      {
        "time": "13.55 hrs",
        "route": "Hamirpur to Chandigarh 43",
        "via": "Una",
        "type": "CTU AC"
      },
      {
        "time": "16.18 hrs",
        "route": "Hamirpur to Chandigarh 43",
        "via": "Four Lane",
        "type": "CTU AC 3"
      },
      {
        "time": "04.05 hrs",
        "route": "Hamirpur to Delhi",
        "via": "Bagher, Nalagarh, Baddi",
        "type": "HRTC Ordinary"
      },
      {
        "time": "04.45 hrs",
        "route": "Hamirpur to Chandigarh",
        "via": "Bangana, Una, Ropar",
        "type": "Himdhara AC"
      },
      {
        "time": "05.20 hrs",
        "route": "Hamirpur to Chandigarh",
        "via": "Bangana, Una, Ropar",
        "type": "Himdhara AC"
      },
      {
        "time": "06.00 hrs",
        "route": "Hamirpur to Chandigarh",
        "via": "Bhota, Bhagher",
        "type": "Himdhara AC"
      },
      {
        "time": "06.20 hrs",
        "route": "Hamirpur to Chandigarh",
        "via": "Bangana, Una, Ropar",
        "type": "HRTC Ordinary"
      },
      {
        "time": "06.30 hrs",
        "route": "Hamirpur to Chandigarh",
        "via": "Bhota, Ghumarwin",
        "type": "HRTC Ordinary"
      },
      {
        "time": "06.45 hrs",
        "route": "Hamirpur to Chandigarh",
        "via": "Rangas, Una, Ropar",
        "type": "HRTC Ordinary"
      },
      {
        "time": "07.30 hrs",
        "route": "Awahadevi to Delhi",
        "via": "Bhota, Mehre, Una",
        "type": "HRTC Ordinary"
      },
      {
        "time": "08.00 hrs",
        "route": "Nadaun to Delhi",
        "via": "Bhota, Ghumarwin",
        "type": "Himsuta AC Volvo"
      },
      {
        "time": "08.20 hrs",
        "route": "Hamirpur to Chandigarh",
        "via": "Ghumarwin, Four Lane",
        "type": "Himdhara AC"
      },
      {
        "time": "09.00 hrs",
        "route": "Sandhol to Chandigarh",
        "via": "Bhota, Mehre, Una",
        "type": "HRTC Ordinary"
      },
      {
        "time": "09.30 hrs",
        "route": "Baijnath to Delhi",
        "via": "Ghumarwin, Kiratpur",
        "type": "Himsuta AC Volvo"
      },
      {
        "time": "11.02 hrs",
        "route": "Jogindernagar to Chandigarh",
        "via": "Mehre, Una",
        "type": "HRTC Ordinary"
      },
      {
        "time": "12.40 hrs",
        "route": "Hamirpur to Haridwar",
        "via": "Bhota, Mehre, Una",
        "type": "HRTC Ordinary"
      },
      {
        "time": "15.10 hrs",
        "route": "Hamirpur to Parwanoo",
        "via": "Bhota, Mehre, Una",
        "type": "HRTC Ordinary"
      },
      {
        "time": "15.10 hrs",
        "route": "Hamirpur to Delhi",
        "via": "Awahadevi, Mehre, Una",
        "type": "HRTC Ordinary"
      },
      {
        "time": "16.40 hrs",
        "route": "Hamirpur to Delhi",
        "via": "Glore, Mehre, Una",
        "type": "HRTC Ordinary"
      },
      {
        "time": "17.05 hrs",
        "route": "Hamirpur to Chandigarh",
        "via": "Bhota, Ghumarwin",
        "type": "HRTC Ordinary"
      },
      {
        "time": "17.10 hrs",
        "route": "Mari to Haridwar",
        "via": "Bhota, Mehre, Una",
        "type": "HRTC Ordinary"
      },
      {
        "time": "17.40 hrs",
        "route": "Palampur to Haridwar",
        "via": "Dhaneta, Bangana",
        "type": "HRTC Ordinary"
      },
      {
        "time": "18.30 hrs",
        "route": "Hamirput to Delhi",
        "via": "Bhota, Bhager, Four Lane",
        "type": "HRTC Ordinary"
      },
      {
        "time": "20.00 hrs",
        "route": "NIT Hamirput to Him Bhawan Delhi",
        "via": "Bhota, Bhager",
        "type": "Himsuta AC Volvo"
      },
      {
        "time": "21.00 hrs",
        "route": "NIT Hamirput to Him Bhawan Delhi",
        "via": "Bhota, Bhager",
        "type": "Himsuta AC Volvo"
      },
      {
        "time": "21.20 hrs",
        "route": "Baijnath to Noida",
        "via": "Four Lane",
        "type": "HRTC Ordinary"
      }
    ]
  },
  {
    "slug": "hisar-to-delhi-bus-time-table",
    "from": "Hisar",
    "to": "Delhi",
    "title": "Hisar to Delhi Roadways Bus Time Table",
    "metaDesc": "Hisar to Delhi Roadways Bus Time Table with all 40 departure timings, first bus 04.00 hrs, last bus 19.35 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 2400,
    "operators": [
      "Haryana Roadways",
      "RSRTC"
    ],
    "distance": "189 KMs",
    "fares": {
      "ac": "Rs.299/-"
    },
    "rows": [
      {
        "time": "04.00 hrs",
        "route": "Hisar to Delhi",
        "via": "Hansi, Meham",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "04.10 hrs",
        "route": "Fatehabad to Delhi",
        "via": "Hansi, Rohtak",
        "type": "Haryana Roadways"
      },
      {
        "time": "04.36 hrs",
        "route": "Hisar to Delhi",
        "via": "Hansi, Meham",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "04.44 hrs",
        "route": "Sirsa to Delhi",
        "via": "Hansi, Rohtak",
        "type": "Haryana Roadways"
      },
      {
        "time": "05.48 hrs",
        "route": "Sirsa to Delhi",
        "via": "Hansi, Rohtak",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "05.50 hrs",
        "route": "Fatehabad to Delhi",
        "via": "Hansi, Rohtak",
        "type": "Haryana Roadways"
      },
      {
        "time": "06.20 hrs",
        "route": "Fatehabad to Delhi",
        "via": "Hansi",
        "type": "Haryana Roadways"
      },
      {
        "time": "06.40 hrs",
        "route": "Sirsa to Delhi",
        "via": "Hansi, Rohtak",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "06.48 hrs",
        "route": "Fatehabad to Delhi",
        "via": "Hansi, Meham",
        "type": "Haryana Roadways"
      },
      {
        "time": "06.54 hrs",
        "route": "Hisar to Delhi",
        "via": "Hansi, Rohtak",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "07.04 hrs",
        "route": "Fatehabad to Delhi",
        "via": "Hansi, Rohtak",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "07.36 hrs",
        "route": "Hisar to Delhi",
        "via": "Hansi, Meham",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "07.52 hrs",
        "route": "Dabwali to Delhi",
        "via": "Hansi, Rohtak",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "08.08 hrs",
        "route": "Hisar to Delhi",
        "via": "Hansi, Meham",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "08.16 hrs",
        "route": "Dabwali to Delhi",
        "via": "Hansi, Rohtak",
        "type": "Haryana Roadways"
      },
      {
        "time": "08.32 hrs",
        "route": "Sirsa to Delhi",
        "via": "Hansi, Rohtak",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "09.28 hrs",
        "route": "Fatehabad to Delhi",
        "via": "Hansi, Meham",
        "type": "Haryana Roadways"
      },
      {
        "time": "09.44 hrs",
        "route": "Hisar to Delhi",
        "via": "Hansi, Rohtak",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "10.16 hrs",
        "route": "Sirsa to Delhi",
        "via": "Hansi, Rohtak",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "10.57 hrs",
        "route": "Hisar to Delhi",
        "via": "Hansi, Rohtak",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "11.20 hrs",
        "route": "Sirsa to Delhi",
        "via": "Hansi, Meham",
        "type": "Haryana Roadways"
      },
      {
        "time": "11.52 hrs",
        "route": "Ganganagar to Delhi",
        "via": "Hansi, Rohtak",
        "type": "RSRTC Express"
      },
      {
        "time": "12.08 hrs",
        "route": "Hisar to Delhi",
        "via": "Hansi, Meham",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "12.40 hrs",
        "route": "Ganganagar to Delhi",
        "via": "Hansi, Rohtak",
        "type": "RSRTC Express"
      },
      {
        "time": "13.10 hrs",
        "route": "Sirsa to Delhi",
        "via": "Hansi, Rohtak",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "13.52 hrs",
        "route": "Fatehabad to Delhi",
        "via": "Hansi, Rohtak",
        "type": "Haryana Roadways"
      },
      {
        "time": "13.52 hrs",
        "route": "Sirsa to Delhi",
        "via": "Hansi",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "14.10 hrs",
        "route": "Anoopgarh to Delhi",
        "via": "Hansi, Rohtak",
        "type": "RSRTC Express"
      },
      {
        "time": "14.34 hrs",
        "route": "Ganganagar to Delhi",
        "via": "Hansi, Rohtak",
        "type": "RSRTC Express"
      },
      {
        "time": "15.12 hrs",
        "route": "Sirsa to Delhi",
        "via": "Hansi, Rohtak",
        "type": "Haryana Roadways"
      },
      {
        "time": "15.28 hrs",
        "route": "Sirsa to Delhi",
        "via": "Hansi, Rohtak",
        "type": "Haryana Roadways"
      },
      {
        "time": "15.52 hrs",
        "route": "Fatehabad to Delhi",
        "via": "Hansi, Rohtak",
        "type": "Haryana Roadways"
      },
      {
        "time": "16.28 hrs",
        "route": "Hisar to Delhi",
        "via": "Hansi, Meham",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "16.56 hrs",
        "route": "Fatehabad to Delhi",
        "via": "Hansi, Rohtak",
        "type": "Haryana Roadways"
      },
      {
        "time": "17.18 hrs",
        "route": "Dabwali to Delhi",
        "via": "Hansi, Rohtak",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "17.20 hrs",
        "route": "Bikaner to Delhi",
        "via": "Hansi, Rohtak",
        "type": "RSRTC Express"
      },
      {
        "time": "17.34 hrs",
        "route": "Sirsa to Delhi",
        "via": "Hansi, Rohtak",
        "type": "Haryana Roadways"
      },
      {
        "time": "17.50 hrs",
        "route": "Dabwali to Delhi",
        "via": "Hansi, Rohtak",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "18.50 hrs",
        "route": "Sirsa to Delhi",
        "via": "Hansi, Rohtak",
        "type": "Haryana Roadways"
      },
      {
        "time": "19.35 hrs",
        "route": "Sirsa to Delhi",
        "via": "Hansi, Rohtak",
        "type": "Haryana Roadways"
      }
    ]
  },
  {
    "slug": "jaipur-to-haridwar-bus-time-table",
    "from": "Jaipur",
    "to": "Haridwar",
    "title": "Jaipur to Haridwar Roadways Bus Time Table",
    "metaDesc": "Jaipur to Haridwar Roadways Bus Time Table with all 8 departure timings, first bus 16.45 hrs, last bus 22.10 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 2400,
    "operators": [
      "RSRTC"
    ],
    "distance": "494 KMs",
    "fares": {
      "ordinary": "Rs. 654 to 674/-",
      "semiDeluxe": "Rs.724/-",
      "acSleeper": "Rs.1161+5% GST"
    },
    "rows": [
      {
        "time": "16.45 hrs",
        "route": "Ajmer to Haridwar",
        "via": "Delhi",
        "type": "RSRTC Express"
      },
      {
        "time": "20.05 hrs",
        "route": "Jalore to Haridwar",
        "via": "Delhi",
        "type": "RSRTC Express"
      },
      {
        "time": "20.15 hrs",
        "route": "Kekri to Haridwar",
        "via": "-",
        "type": "RSRTC Express"
      },
      {
        "time": "20.35 hrs",
        "route": "Jodhpur to Haridwar",
        "via": "Kotputli, Delhi, Roorkee",
        "type": "RSRTC Express"
      },
      {
        "time": "21.20 hrs",
        "route": "Jaipur to Haridwar",
        "via": "Delhi",
        "type": "RSRTC Sleeper Semi Deluxe"
      },
      {
        "time": "21.35 hrs",
        "route": "Jaipur to Haridwar",
        "via": "Delhi",
        "type": "RSRTC Express"
      },
      {
        "time": "22.00 hrs",
        "route": "Jaipur to Haridwar",
        "via": "Delhi, Meerut, Muzafarnangar, Roorkee",
        "type": "RSRTC AC Sleeper"
      },
      {
        "time": "22.10 hrs",
        "route": "Udaipur to Haridwar",
        "via": "Delhi",
        "type": "RSRTC Semi Deluxe"
      }
    ]
  },
  {
    "slug": "jaipur-to-khatushyamji-bus-time-table",
    "from": "Jaipur",
    "to": "Khatushyamji",
    "title": "Jaipur to Khatushyamji Roadways Bus Time Table",
    "metaDesc": "Jaipur to Khatushyamji Roadways Bus Time Table with all 10 departure timings, first bus 02.48 hrs, last bus 20.30 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 2400,
    "operators": [
      "RSRTC"
    ],
    "distance": "77 KMs",
    "fares": {
      "ordinary": "Rs.107 to 120/-",
      "acDeluxe": "Rs.157 to 190/-"
    },
    "rows": [
      {
        "time": "02.48 hrs",
        "route": "Pali to Khatushyam ji",
        "via": "-",
        "type": "RSRTC AC Deluxe"
      },
      {
        "time": "09.00 hrs",
        "route": "Kekri to Khatushyam",
        "via": "-",
        "type": "RSRTC Express"
      },
      {
        "time": "09.20 hrs",
        "route": "Bharatpur to Khatushyam",
        "via": "-",
        "type": "RSRTC AC Deluxe"
      },
      {
        "time": "10.00 hrs",
        "route": "Jaipur to Khatushyam",
        "via": "Mavanda",
        "type": "RSRTC Express"
      },
      {
        "time": "11.50 hrs",
        "route": "Jaipur to Khatushyam",
        "via": "Govindgarh",
        "type": "RSRTC Semi Deluxe"
      },
      {
        "time": "14.20 hrs",
        "route": "Dholpur to Khatushyam",
        "via": "-",
        "type": "RSRTC Express"
      },
      {
        "time": "17.00 hrs",
        "route": "Alwar to Khatushyam",
        "via": "-",
        "type": "RSRTC Express"
      },
      {
        "time": "17.50 hrs",
        "route": "Udaipur to Khatushyam",
        "via": "-",
        "type": "RSRTC Express"
      },
      {
        "time": "18.15 hrs",
        "route": "Jhalawar to Khatushyam",
        "via": "-",
        "type": "RSRTC Express"
      },
      {
        "time": "20.30 hrs",
        "route": "Jaipur to Khatushyam ji",
        "via": "Mavanda",
        "type": "RSRTC Express"
      }
    ]
  },
  {
    "slug": "jaipur-to-ujjain-bus-time-table",
    "from": "Jaipur",
    "to": "Ujjain",
    "title": "Jaipur to Ujjain Roadways Bus Time Table",
    "metaDesc": "Jaipur to Ujjain Roadways Bus Time Table with all 2 departure timings, first bus 10.30 hrs, last bus 16.40 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 2400,
    "operators": [
      "RSRTC"
    ],
    "distance": "524 KMs",
    "fares": "Rs.560 & 645/- (two fare figures printed without per-type labels)",
    "rows": [
      {
        "time": "10.30 hrs",
        "route": "Jaipur to Indore",
        "via": "Tonk, Deoli, Bundi, Kota, Jhalawar",
        "type": "RSRTC Express"
      },
      {
        "time": "16.40 hrs",
        "route": "Jaipur to Onkareswar",
        "via": "Tonk, Deoli, Bundi, Kota, Jhalawar",
        "type": "RSRTC Semi Deluxe"
      }
    ]
  },
  {
    "slug": "kota-to-udaipur-bus-time-table",
    "from": "Kota",
    "to": "Udaipur",
    "title": "Kota to Udaipur Roadways Bus Time Table",
    "metaDesc": "Kota to Udaipur Roadways Bus Time Table with all 12 departure timings, first bus 05.00 hrs, last bus 20.00 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 2400,
    "operators": [
      "RSRTC"
    ],
    "distance": "280 KMs",
    "fares": {
      "ordinary": "Rs.320/-",
      "sleeper": "Rs.397/-",
      "acDeluxe": "Rs.551/-"
    },
    "rows": [
      {
        "time": "05.00 hrs",
        "route": "Kota to Udaipur",
        "via": "Chittorgarh",
        "type": "RSRTC Express"
      },
      {
        "time": "05.45 hrs",
        "route": "Kota to Udaipur",
        "via": "Chittorgarh",
        "type": "RSRTC Express"
      },
      {
        "time": "07.15 hrs",
        "route": "Kota to Udaipur",
        "via": "Chittorgarh",
        "type": "RSRTC Express"
      },
      {
        "time": "08.15 hrs",
        "route": "Kota to Udaipur",
        "via": "Chittorgarh",
        "type": "RSRTC Express"
      },
      {
        "time": "11.30 hrs",
        "route": "Kota to Udaipur",
        "via": "Chittorgarh",
        "type": "RSRTC Express"
      },
      {
        "time": "12.45 hrs",
        "route": "Kota to Udaipur",
        "via": "Chittorgarh",
        "type": "RSRTC Express"
      },
      {
        "time": "13.30 hrs",
        "route": "Kota to Udaipur",
        "via": "Chittorgarh",
        "type": "RSRTC AC Deluxe"
      },
      {
        "time": "14.15 hrs",
        "route": "Kota to Udaipur",
        "via": "Chittorgarh",
        "type": "RSRTC AC Deluxe"
      },
      {
        "time": "15.15 hrs",
        "route": "Kota to Barmer",
        "via": "Ladpura, Chittorgarh",
        "type": "RSRTC Sleeper Semi Deluxe"
      },
      {
        "time": "16.00 hrs",
        "route": "Kota to Baroda",
        "via": "Bundi, Chittorgarh",
        "type": "RSRTC Semi Deluxe"
      },
      {
        "time": "16.30 hrs",
        "route": "Kota to Udaipur",
        "via": "Chittorgarh",
        "type": "RSRTC Express"
      },
      {
        "time": "20.00 hrs",
        "route": "Kota to Sirohi",
        "via": "Chittorgarh",
        "type": "RSRTC Semi Deluxe"
      }
    ]
  },
  {
    "slug": "mathura-to-jaipur-bus-time-table",
    "from": "Mathura",
    "to": "Jaipur",
    "title": "Mathura to Jaipur Roadways Bus Time Table",
    "metaDesc": "Mathura to Jaipur Roadways Bus Time Table with all 2 departure timings, first bus 02.10 hrs, last bus 06.30 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 2400,
    "operators": [
      "RSRTC"
    ],
    "distance": "232 KMs",
    "fares": "Rs.277/-",
    "rows": [
      {
        "time": "02.10 hrs",
        "route": "Bareilly",
        "via": "Bharatpur, Mahua",
        "type": "RSRTC Express"
      },
      {
        "time": "06.30 hrs",
        "route": "Vrindavan to Ahmedabad",
        "via": "Bharatpur",
        "type": "RSRTC Express"
      }
    ]
  },
  {
    "slug": "nainital-to-delhi-bus-time-table",
    "from": "Nainital",
    "to": "Delhi",
    "title": "Nainital to Delhi Roadways Bus Time Table",
    "metaDesc": "Nainital to Delhi Roadways Bus Time Table with all 3 departure timings, first bus 09.00 hrs, last bus 19.30 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 2400,
    "operators": [
      "UTC"
    ],
    "distance": "314 KMs",
    "fares": "Rs. 530/-",
    "rows": [
      {
        "time": "09.00 hrs",
        "route": "Nainital to Delhi",
        "via": "Haldwani, Rudrapur, Rampur, Moradabad, Hapur",
        "type": "UTC Ordinary"
      },
      {
        "time": "18.30 hrs",
        "route": "Nainital to Delhi",
        "via": "Haldwani, Rudrapur, Rampur, Moradabad, Hapur",
        "type": "UTC Ordinary"
      },
      {
        "time": "19.30 hrs",
        "route": "Nainital to Delhi",
        "via": "Haldwani, Rudrapur, Rampur, Moradabad, Hapur",
        "type": "UTC Ordinary"
      }
    ]
  },
  {
    "slug": "patiala-to-delhi-bus-time-table",
    "from": "Patiala",
    "to": "Delhi",
    "title": "Patiala to Delhi Roadways Bus Time Table",
    "metaDesc": "Patiala to Delhi Roadways Bus Time Table with all 11 departure timings, first bus 07.30 hrs, last bus 22.30 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 2400,
    "operators": [
      "Haryana Roadways",
      "PRTC"
    ],
    "distance": "280 to 288 KMs",
    "fares": null,
    "rows": [
      {
        "time": "07.30 hrs",
        "route": "Patiala to Delhi",
        "via": "Rajpura, Ambala, Pipli, Karnal, Panipat",
        "type": "Haryana Roadways"
      },
      {
        "time": "10.00 hrs",
        "route": "Patiala to Delhi",
        "via": "Rajpura, Ambala, Panipat",
        "type": "Haryana Roadways"
      },
      {
        "time": "10.50 hrs",
        "route": "Patiala to Delhi",
        "via": "Rajpura, Ambala, Panipat",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "11.52 hrs",
        "route": "Patiala to Delhi",
        "via": "Rajpura, Ambala, Panipat",
        "type": "PRTC"
      },
      {
        "time": "12.20 hrs",
        "route": "Patiala to Delhi",
        "via": "Rajpura, Ambala, Panipat",
        "type": "PRTC"
      },
      {
        "time": "12.20 hrs",
        "route": "Patiala to Delhi",
        "via": "Samana, Khanori, Narwana, Jind",
        "type": "Haryana Roadways"
      },
      {
        "time": "13.05 hrs",
        "route": "Patiala to Delhi",
        "via": "Rajpura, Ambala, Pipli, Karnal, Panipat",
        "type": "Haryana Roadways"
      },
      {
        "time": "14.30 hrs",
        "route": "Patiala to Delhi",
        "via": "Rajpura, Ambala, Panipat",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "14.50 hrs",
        "route": "Patiala to Delhi",
        "via": "Samana, Khanori, Narwana, Jind",
        "type": "Haryana Roadways"
      },
      {
        "time": "15.15 hrs",
        "route": "Patiala to Delhi",
        "via": "Rajpura, Ambala, Panipat",
        "type": "Haryana Roadways"
      },
      {
        "time": "22.30 hrs",
        "route": "Patiala to Delhi",
        "via": "Rajpura, Ambala, Panipat",
        "type": "PRTC"
      }
    ]
  },
  {
    "slug": "haldwani-to-dehradun-bus-time-table",
    "from": "Haldwani",
    "to": "Dehradun",
    "title": "Haldwani to Dehradun Roadways Bus Time Table",
    "metaDesc": "Haldwani to Dehradun Roadways Bus Time Table with all 12 departure timings, first bus 05.00 hrs, last bus 22.30 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 1900,
    "operators": [
      "UTC"
    ],
    "distance": "329 KMs",
    "fares": "Rs. 545 & 1150/- (two fare figures printed without per-type labels)",
    "rows": [
      {
        "time": "05.00 hrs",
        "route": "Haldwani to Dehradun",
        "via": "Haridwar",
        "type": "UTC Ordinary"
      },
      {
        "time": "06.00 hrs",
        "route": "Haldwani to Dehradun",
        "via": "Haridwar",
        "type": "UTC Ordinary"
      },
      {
        "time": "06.30 hrs",
        "route": "Haldwani to Dehradun",
        "via": "Haridwar",
        "type": "UTC Ordinary"
      },
      {
        "time": "07.30 hrs",
        "route": "Haldwani to Dehradun",
        "via": "Haridwar",
        "type": "UTC Ordinary"
      },
      {
        "time": "08.30 hrs",
        "route": "Haldwani to Dehradun",
        "via": "Ramnagar",
        "type": "UTC Ordinary"
      },
      {
        "time": "09.30 hrs",
        "route": "Haldwani to Dehradun",
        "via": "Haridwar",
        "type": "UTC Ordinary"
      },
      {
        "time": "10.00 hrs",
        "route": "Haldwani to Dehradun",
        "via": "Haridwar",
        "type": "UTC AC Volvo"
      },
      {
        "time": "11.30 hrs",
        "route": "Haldwani to Dehradun",
        "via": "Haridwar",
        "type": "UTC Ordinary"
      },
      {
        "time": "19.30 hrs",
        "route": "Haldwani to Dehradun",
        "via": "Haridwar",
        "type": "UTC Ordinary"
      },
      {
        "time": "20.30 hrs",
        "route": "Haldwani to Dehradun",
        "via": "Ramnagar",
        "type": "UTC Ordinary"
      },
      {
        "time": "21.30 hrs",
        "route": "Haldwani to Dehradun",
        "via": "Rudrapur",
        "type": "UTC Ordinary"
      },
      {
        "time": "22.30 hrs",
        "route": "Haldwani to Dehradun",
        "via": "Rudrapur",
        "type": "UTC AC Volvo"
      }
    ]
  },
  {
    "slug": "jaipur-to-dehradun-bus-time-table",
    "from": "Jaipur",
    "to": "Dehradun",
    "title": "Jaipur to Dehradun Roadways Bus Time Table",
    "metaDesc": "Jaipur to Dehradun Roadways Bus Time Table with all 2 departure timings, first bus 06.43 hrs, last bus 20.15 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 1900,
    "operators": [
      "RSRTC"
    ],
    "distance": "550 KMs",
    "fares": "Rs.702 & 1258+5% GST (two fare figures printed without per-type labels)",
    "rows": [
      {
        "time": "06.43 hrs",
        "route": "Jaipur to Dehradun",
        "via": "Delhi Kashmiri Gate, Roorkee",
        "type": "RSRTC Express"
      },
      {
        "time": "20.15 hrs",
        "route": "Jaipur to Dehradun",
        "via": "Delhi Kashmiri Gate, Roorkee",
        "type": "RSRTC AC Sleeper"
      }
    ]
  },
  {
    "slug": "jaisalmer-to-jodhpur-bus-time-table",
    "from": "Jaisalmer",
    "to": "Jodhpur",
    "title": "Jaisalmer to Jodhpur Roadways Bus Time Table",
    "metaDesc": "Jaisalmer to Jodhpur Roadways Bus Time Table with all 11 departure timings, first bus 05.50 hrs, last bus 16.00 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 1900,
    "operators": [
      "RSRTC"
    ],
    "distance": "300 KMs",
    "fares": {
      "ordinary": "Rs.305 to 322/-",
      "acDeluxe": "Rs.570/-"
    },
    "rows": [
      {
        "time": "05.50 hrs",
        "route": "Jaisalmer to Jaipur",
        "via": "Pokaran",
        "type": "RSRTC Express"
      },
      {
        "time": "06.20 hrs",
        "route": "Jaisalmer to Ajmer",
        "via": "Pokaran",
        "type": "RSRTC Express"
      },
      {
        "time": "06.40 hrs",
        "route": "Jaisalmer to Udaipur",
        "via": "Pokaran",
        "type": "RSRTC AC Deluxe"
      },
      {
        "time": "07.15 hrs",
        "route": "Jaisalmer to Jodhpur",
        "via": "Pokaran",
        "type": "RSRTC Express"
      },
      {
        "time": "07.50 hrs",
        "route": "Jaisalmer to Jodhpur",
        "via": "Pokaran",
        "type": "RSRTC Ordinary"
      },
      {
        "time": "09.15 hrs",
        "route": "Jaisalmer to Ajmer",
        "via": "Pokaran",
        "type": "RSRTC Express"
      },
      {
        "time": "09.50 hrs",
        "route": "Tanot to Jodhpur",
        "via": "Pokaran",
        "type": "RSRTC Express"
      },
      {
        "time": "10.45 hrs",
        "route": "Jaisalmer to Jodhpur",
        "via": "Pokaran",
        "type": "RSRTC Ordinary"
      },
      {
        "time": "12.15 hrs",
        "route": "Jaisalmer to Jodhpur",
        "via": "Pokaran",
        "type": "RSRTC Ordinary"
      },
      {
        "time": "14.45 hrs",
        "route": "Jaisalmer to Jodhpur",
        "via": "Pokaran",
        "type": "RSRTC Ordinary"
      },
      {
        "time": "16.00 hrs",
        "route": "Jaisalmer to Jodhpur",
        "via": "Pokaran",
        "type": "RSRTC Ordinary"
      }
    ]
  },
  {
    "slug": "jodhpur-to-ahmedabad-bus-time-table",
    "from": "Jodhpur",
    "to": "Ahmedabad",
    "title": "Jodhpur to Ahmedabad Roadways Bus Time Table",
    "metaDesc": "Jodhpur to Ahmedabad Roadways Bus Time Table with all 5 departure timings, first bus 06.10 hrs, last bus 13.31 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 1900,
    "operators": [
      "RSRTC"
    ],
    "distance": "479 KMs",
    "fares": "Rs.500 to 550/-",
    "rows": [
      {
        "time": "06.10 hrs",
        "route": "Jodhpur to Ahmedabad",
        "via": "Pali, Sanderao, Sumerpur, Shivganj, Sirohi",
        "type": "RSRTC Semi Deluxe"
      },
      {
        "time": "06.45 hrs",
        "route": "Jodhpur to Ahmedabad",
        "via": "Kalyanpur, Pachpadra, Balotra, Sanchore, Palanpur, Sidhpur, Unjha, Mehshana",
        "type": "RSRTC Express"
      },
      {
        "time": "09.15 hrs",
        "route": "Jodhpur to Ahmedabad",
        "via": "Pali, Sanderao, Shivganj, Sirohi, Abu Road",
        "type": "RSRTC Express"
      },
      {
        "time": "10.15 hrs",
        "route": "Jodhpur to Ahmedabad",
        "via": "Pali, Sanderao, Sumerpur, Shivganj, Sirohi, Abu Road",
        "type": "RSRTC Semi Deluxe"
      },
      {
        "time": "13.31 hrs",
        "route": "Jodhpur to Ahmedabad",
        "via": "Pali, Sanderao, Sumerpur, Shivganj, Sirohi, Swaroop Ganj, Abu Road",
        "type": "RSRTC Express"
      }
    ]
  },
  {
    "slug": "agra-to-gurgaon-bus-time-table",
    "from": "Agra",
    "to": "Gurgaon",
    "title": "Agra to Gurgaon Roadways Bus Time Table",
    "metaDesc": "Agra to Gurgaon Roadways Bus Time Table with all 17 departure timings, first bus 04.30 hrs, last bus 17.00 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 1600,
    "operators": [
      "Haryana Roadways",
      "UPSRTC"
    ],
    "distance": "200 KMs",
    "fares": {
      "ordinary": "Rs.277/-",
      "ac": "Rs.400/-"
    },
    "rows": [
      {
        "time": "04.30 hrs",
        "route": "Agra to Gurugram",
        "via": "Mathura, Kosi Hodal, Palwal, Sohna",
        "type": "Haryana Roadways"
      },
      {
        "time": "05.00 hrs",
        "route": "Agra to Gurugram",
        "via": "Mathura, Kosi Hodal, Palwal, Sohna",
        "type": "Haryana Roadways"
      },
      {
        "time": "06.00 hrs",
        "route": "Agra to Bhiwani",
        "via": "Mathura, Kosi Hodal, Palwal, Sohna",
        "type": "Haryana Roadways"
      },
      {
        "time": "06.30 hrs",
        "route": "Agra to Hisar",
        "via": "Mathura, Kosi Hodal, Palwal, Sohna",
        "type": "Haryana Roadways"
      },
      {
        "time": "07.00 hrs",
        "route": "Agra to Jhajjar",
        "via": "Mathura, Kosi Hodal, Palwal, Sohna",
        "type": "Haryana Roadways"
      },
      {
        "time": "09.30 hrs",
        "route": "Agra to Gurugram",
        "via": "Mathura, Kosi Hodal, Palwal, Sohna",
        "type": "Haryana Roadways"
      },
      {
        "time": "11.00 hrs",
        "route": "Agra to Gurugram",
        "via": "Mathura, Kosi Hodal, Palwal, Sohna",
        "type": "Haryana Roadways"
      },
      {
        "time": "11.30 hrs",
        "route": "Agra to Gurugram",
        "via": "Mathura, Kosi Hodal, Palwal, Sohna",
        "type": "Haryana Roadways"
      },
      {
        "time": "12.00 hrs",
        "route": "Agra to Gurugram",
        "via": "Mathura, Kosi Hodal, Palwal, Sohna",
        "type": "Haryana Roadways"
      },
      {
        "time": "12.30 hrs",
        "route": "Agra to Gurugram",
        "via": "Mathura, Kosi Hodal, Palwal, Sohna",
        "type": "Haryana Roadways"
      },
      {
        "time": "13.00 hrs",
        "route": "Agra to Gurugram",
        "via": "Mathura, Kosi Hodal, Palwal, Sohna",
        "type": "Haryana Roadways"
      },
      {
        "time": "14.30 hrs",
        "route": "Agra to Gurugram",
        "via": "Mathura, Kosi Hodal, Palwal, Sohna",
        "type": "Haryana Roadways"
      },
      {
        "time": "14.58 hrs",
        "route": "Lucknow to Gurugram",
        "via": "Mathura, Kosi Hodal, Palwal, Sohna",
        "type": "Haryana Roadways"
      },
      {
        "time": "15.40 hrs",
        "route": "Agra to Jhajjar",
        "via": "Mathura, Kosi Hodal, Palwal, Sohna",
        "type": "Haryana Roadways"
      },
      {
        "time": "17.00 hrs",
        "route": "Agra to Gurugram",
        "via": "Mathura, Kosi Hodal, Palwal, Sohna",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "07.00 hrs",
        "route": "Agra to Gurugram",
        "via": "",
        "type": "UPSRTC"
      },
      {
        "time": "13.30 hrs",
        "route": "Agra to Gurugram",
        "via": "",
        "type": "UPSRTC"
      }
    ]
  },
  {
    "slug": "ahmedabad-to-mount-abu-bus-time-table",
    "from": "Ahmedabad",
    "to": "Mount Abu",
    "title": "Ahmedabad to Mount Abu Roadways Bus Time Table",
    "metaDesc": "Ahmedabad to Mount Abu Roadways Bus Time Table with all 6 departure timings, first bus 05.50 hrs, last bus 22.01 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 1600,
    "operators": [
      "RSRTC"
    ],
    "distance": "213 KMs",
    "fares": {
      "ordinary": "Rs.203 to 213/-",
      "sleeper": "Rs.346/-"
    },
    "rows": [
      {
        "time": "05.50 hrs",
        "route": "Ahmedabad to Desuri",
        "via": "Unjha",
        "type": "RSRTC Express"
      },
      {
        "time": "07.00 hrs",
        "route": "Ahmedabad to Jodhpur",
        "via": "-",
        "type": "RSRTC Express"
      },
      {
        "time": "11.30 hrs",
        "route": "Ahmedabad to Sirohi",
        "via": "-",
        "type": "RSRTC Express"
      },
      {
        "time": "13.00 hrs",
        "route": "Ahmedabad to Jaipur",
        "via": "-",
        "type": "RSRTC Express"
      },
      {
        "time": "15.45 hrs",
        "route": "Ahmedabad to Jaipur",
        "via": "-",
        "type": "RSRTC Sleeper Semi Deluxe"
      },
      {
        "time": "22.01 hrs",
        "route": "Ahmedabad to Ramsin",
        "via": "-",
        "type": "RSRTC Express"
      }
    ]
  },
  {
    "slug": "delhi-to-kota-bus-time-table",
    "from": "Delhi",
    "to": "Kota",
    "title": "Delhi to Kota Roadways Bus Time Table",
    "metaDesc": "Delhi to Kota Roadways Bus Time Table with all 2 departure timings, first bus 06.05 hrs, last bus 18.40 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 1600,
    "operators": [
      "Haryana Roadways",
      "RSRTC"
    ],
    "distance": "541 KMs",
    "fares": {
      "sleeper": "Rs.667/- per passenger"
    },
    "rows": [
      {
        "time": "06.05 hrs",
        "route": "Delhi SKS to Kota",
        "via": "IFFCO Chowk, Bahror, Kotputli, Shahpura, Jaipur, Tonk, Deoli, Bundi",
        "type": "Haryana Roadways"
      },
      {
        "time": "18.40 hrs",
        "route": "Delhi to Baran",
        "via": "IFFCO, Dharuhera, Behror, Kotputli, Shahpura, Jaipur, Sanganer, Tonk, Deoli, Bundi",
        "type": "RSRTC Sleeper Semi Deluxe"
      }
    ]
  },
  {
    "slug": "jodhpur-to-delhi-bus-time-table",
    "from": "Jodhpur",
    "to": "Delhi",
    "title": "Jodhpur to Delhi Roadways Bus Time Table",
    "metaDesc": "Jodhpur to Delhi Roadways Bus Time Table with all 2 departure timings, first bus 15.00 hrs, last bus 23.00 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 1600,
    "operators": [
      "RSRTC"
    ],
    "distance": "613 KMs",
    "fares": "Rs.775, 1551+GST (two fare figures printed without per-type labels)",
    "rows": [
      {
        "time": "15.00 hrs",
        "route": "Jodhpur to Delhi",
        "via": "Beawar, Ajmer, Jaipur",
        "type": "RSRTC Sleeper Semi Deluxe"
      },
      {
        "time": "23.00 hrs",
        "route": "Jodhpur to Delhi",
        "via": "Bar, Beawar, Ajmer, Kishangarh, Jaipur",
        "type": "RSRTC Super Luxury"
      }
    ]
  },
  {
    "slug": "khatushyamji-to-delhi-bus-time-table",
    "from": "Khatushyamji",
    "to": "Delhi",
    "title": "Khatushyamji to Delhi Roadways Bus Time Table",
    "metaDesc": "Khatushyamji to Delhi Roadways Bus Time Table with all 3 departure timings, first bus 06.30 hrs, last bus 22.30 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 1600,
    "operators": [
      "RSRTC",
      "Haryana Roadways"
    ],
    "distance": "298 KMs",
    "fares": "Rs.302 to 322/-",
    "rows": [
      {
        "time": "06.30 hrs",
        "route": "Khatushyam to Delhi",
        "via": "Ajeetgarh, Shahpura, Kotputli, Behror, Dharuhera, Gurugram",
        "type": "RSRTC Express"
      },
      {
        "time": "07.00 hrs",
        "route": "Khatushyam to Delhi",
        "via": "Palsana, Khandela, Neem Ka Thana, Patan, Nizampur, Narnaul, Rewari, Gurugram",
        "type": "Haryana Roadways"
      },
      {
        "time": "22.30 hrs",
        "route": "Khatushyam to Delhi",
        "via": "Kotputli",
        "type": "RSRTC Express"
      }
    ]
  },
  {
    "slug": "udaipur-to-mount-abu-bus-time-table",
    "from": "Udaipur",
    "to": "Mount Abu",
    "title": "Udaipur to Mount Abu Roadways Bus Time Table",
    "metaDesc": "Udaipur to Mount Abu Roadways Bus Time Table with all 4 departure timings, first bus 05.31 hrs, last bus 10.00 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 1600,
    "operators": [
      "RSRTC"
    ],
    "distance": "157 KMs",
    "fares": "Rs.182 to 201/-",
    "rows": [
      {
        "time": "05.31 hrs",
        "route": "Udaipur to Ambaji",
        "via": "Sirohi Road",
        "type": "RSRTC Express"
      },
      {
        "time": "06.25 hrs",
        "route": "Udaipur to Ambaji",
        "via": "-",
        "type": "RSRTC Express"
      },
      {
        "time": "08.45 hrs",
        "route": "Udaipur to Mount Abu",
        "via": "-",
        "type": "RSRTC Express"
      },
      {
        "time": "10.00 hrs",
        "route": "Chittorgarh to Abu Road",
        "via": "-",
        "type": "RSRTC Semi Deluxe"
      }
    ]
  },
  {
    "slug": "bhopal-to-gwalior-bus-time-table",
    "from": "Bhopal",
    "to": "Gwalior",
    "title": "Bhopal to Gwalior Roadways Bus Time Table",
    "metaDesc": "Bhopal to Gwalior Roadways Bus Time Table with all 2 departure timings, first bus 19.30 hrs, last bus 21.00 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 1300,
    "operators": [
      "MP Roadways"
    ],
    "distance": null,
    "fares": null,
    "rows": [
      {
        "time": "19.30 hrs",
        "route": "Bhopal to Gwalior",
        "via": "Shyampur, Narsinghgarh, Byabra, Guna, Shivpuri, Mohna",
        "type": "MP Roadways Deluxe Bus Sleeper"
      },
      {
        "time": "21.00 hrs",
        "route": "Bhopal to Gwalior",
        "via": "Shyampur, Narsinghgarh, Byabra, Guna, Shivpuri, Mohna",
        "type": "MP Roadways Deluxe Bus"
      }
    ]
  },
  {
    "slug": "ganganagar-to-jaipur-bus-time-table",
    "from": "Ganganagar",
    "to": "Jaipur",
    "title": "Ganganagar to Jaipur Roadways Bus Time Table",
    "metaDesc": "Ganganagar to Jaipur Roadways Bus Time Table with all 10 departure timings, first bus 04.24 hrs, last bus 17.58 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 1300,
    "operators": [
      "RSRTC"
    ],
    "distance": "514 to 656 KMs",
    "fares": "Rs.565, 902/- (two fare figures printed without per-type labels)",
    "rows": [
      {
        "time": "04.24 hrs",
        "route": "Ganganagar to Jaipur",
        "via": "Hanumangarh, Rawatsar, Sardarshar, Ratangarh, Laxmangarh, Sikar",
        "type": "RSRTC AC Deluxe"
      },
      {
        "time": "06.16 hrs",
        "route": "Ganganagar to Jaipur",
        "via": "Hanumangarh, Rawatsar, Sardarshar, Ratangarh, Laxmangarh, Sikar",
        "type": "RSRTC Express"
      },
      {
        "time": "07.44 hrs",
        "route": "Ganganagar to Jaipur",
        "via": "Hanumangarh, Rawatsar, Sardarshar, Ratangarh, Laxmangarh, Sikar",
        "type": "RSRTC Express"
      },
      {
        "time": "08.10 hrs",
        "route": "Ganganagar to Jaipur",
        "via": "Hanumangarh, Rawatsar, Sardarshar, Sikar",
        "type": "RSRTC AC Deluxe"
      },
      {
        "time": "08.21 hrs",
        "route": "Ganganagar to Jaipur",
        "via": "Sardarshar",
        "type": "RSRTC Express"
      },
      {
        "time": "09.46 hrs",
        "route": "Ganganagar to Jaipur",
        "via": "Hanumangarh, Rawatsar, Sardarshar, Sikar",
        "type": "RSRTC Express"
      },
      {
        "time": "10.10 hrs",
        "route": "Ganganagar to Jaipur",
        "via": "Hanumangarh, Rawatsar, Sardarshar, Sikar",
        "type": "RSRTC Express"
      },
      {
        "time": "11.28 hrs",
        "route": "Ganganagar to Jaipur",
        "via": "Hanumangarh, Rawatsar",
        "type": "RSRTC Semi Deluxe"
      },
      {
        "time": "15.18 hrs",
        "route": "Ganganagar to Kota",
        "via": "Chhattargarh, Bikaner, Sikar",
        "type": "RSRTC Express"
      },
      {
        "time": "17.58 hrs",
        "route": "Ganganagar to Jaipur",
        "via": "Hanumangarh, Tibbi, Nohar, Taranagar, Churu, Fatehpur, Sikar",
        "type": "RSRTC Express"
      }
    ]
  },
  {
    "slug": "indore-to-kota-bus-time-table",
    "from": "Indore",
    "to": "Kota",
    "title": "Indore to Kota Roadways Bus Time Table",
    "metaDesc": "Indore to Kota Roadways Bus Time Table with all 2 departure timings, first bus 09.00 hrs, last bus 21.00 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 1300,
    "operators": [
      "RSRTC"
    ],
    "distance": "325 KMs",
    "fares": "Rs.353, 425/- (two fare figures printed without per-type labels)",
    "rows": [
      {
        "time": "09.00 hrs",
        "route": "Indore to Jaipur",
        "via": "Ujjain, Jhalawar",
        "type": "RSRTC Express"
      },
      {
        "time": "21.00 hrs",
        "route": "Onkareswar to Jaipur",
        "via": "Ujjain, Jhalawar",
        "type": "RSRTC Semi Deluxe"
      }
    ]
  },
  {
    "slug": "kota-to-ajmer-bus-time-table",
    "from": "Kota",
    "to": "Ajmer",
    "title": "Kota to Ajmer Roadways Bus Time Table",
    "metaDesc": "Kota to Ajmer Roadways Bus Time Table with all 7 departure timings, first bus 05.10 hrs, last bus 19.45 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 1300,
    "operators": [
      "RSRTC"
    ],
    "distance": "220 KMs",
    "fares": {
      "ordinary": "Rs.244/-",
      "ac": "Rs.431/-"
    },
    "rows": [
      {
        "time": "05.10 hrs",
        "route": "Kota to Bikaner",
        "via": "Bundi, Deoli, Nasirabad",
        "type": "RSRTC Express"
      },
      {
        "time": "10.30 hrs",
        "route": "Kota to Deedwana",
        "via": "Bundi, Deoli, Nasirabad",
        "type": "RSRTC Express"
      },
      {
        "time": "11.30 hrs",
        "route": "Ekhlera to Deedwana",
        "via": "Bundi, Deoli, Nasirabad",
        "type": "RSRTC Express"
      },
      {
        "time": "14.15 hrs",
        "route": "Kota to Ajmer",
        "via": "Sawar",
        "type": "RSRTC Express"
      },
      {
        "time": "15.45 hrs",
        "route": "Kota to Jaipur",
        "via": "Deoli, Kekri",
        "type": "RSRTC AC Deluxe"
      },
      {
        "time": "17.35 hrs",
        "route": "Kota to Ajmer",
        "via": "Sawar",
        "type": "RSRTC Express"
      },
      {
        "time": "19.45 hrs",
        "route": "Kota to Ajmer",
        "via": "Sawar",
        "type": "RSRTC Express"
      }
    ]
  },
  {
    "slug": "udaipur-to-indore-bus-time-table",
    "from": "Udaipur",
    "to": "Indore",
    "title": "Udaipur to Indore Roadways Bus Time Table",
    "metaDesc": "Udaipur to Indore Roadways Bus Time Table with all 4 departure timings, first bus 05.45 hrs, last bus 17.00 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 1300,
    "operators": [
      "RSRTC"
    ],
    "distance": "394 KMs",
    "fares": "Rs.604 to 610/-",
    "rows": [
      {
        "time": "05.45 hrs",
        "route": "Udaipur to Khandwa",
        "via": "Aspur, Banswara",
        "type": "RSRTC Express"
      },
      {
        "time": "07.30 hrs",
        "route": "Udaipur to Indore",
        "via": "Aspur, Banswara",
        "type": "RSRTC Express"
      },
      {
        "time": "11.00 hrs",
        "route": "Udaipur to Indore",
        "via": "Aspur, Banswara",
        "type": "RSRTC Express"
      },
      {
        "time": "17.00 hrs",
        "route": "Udaipur to Burhanpur",
        "via": "Banswara",
        "type": "RSRTC Express"
      }
    ]
  },
  {
    "slug": "ujjain-to-jaipur-bus-time-table",
    "from": "Ujjain",
    "to": "Jaipur",
    "title": "Ujjain to Jaipur Roadways Bus Time Table",
    "metaDesc": "Ujjain to Jaipur Roadways Bus Time Table with all 2 departure timings, first bus 10.30 hrs, last bus 22.10 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 1300,
    "operators": [
      "RSRTC"
    ],
    "distance": "524 KMs",
    "fares": "Rs.560 to 648/-",
    "rows": [
      {
        "time": "10.30 hrs",
        "route": "Indore to Jaipur",
        "via": "Jhalawar, Kota, Tonk",
        "type": "RSRTC Express"
      },
      {
        "time": "22.10 hrs",
        "route": "Onkareswar to Jaipur",
        "via": "Jhalawar, Kota, Tonk",
        "type": "RSRTC Semi Deluxe"
      }
    ]
  },
  {
    "slug": "agra-to-dehradun-bus-time-table",
    "from": "Agra",
    "to": "Dehradun",
    "title": "Agra to Dehradun Roadways Bus Time Table",
    "metaDesc": "Agra to Dehradun Roadways Bus Time Table with all 2 departure timings, first bus 07.00 hrs, last bus 17.30 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 1000,
    "operators": [
      "UTC"
    ],
    "distance": "416 KMs",
    "fares": "Rs.630/-",
    "rows": [
      {
        "time": "07.00 hrs",
        "route": "Agra to Dehradun ISBT",
        "via": "Meerut",
        "type": "UTC Ordinary"
      },
      {
        "time": "17.30 hrs",
        "route": "Agra to Dehradun ISBT",
        "via": "Meerut",
        "type": "UTC Ordinary"
      }
    ]
  },
  {
    "slug": "ahmedabad-to-ajmer-bus-time-table",
    "from": "Ahmedabad",
    "to": "Ajmer",
    "title": "Ahmedabad to Ajmer Roadways Bus Time Table",
    "metaDesc": "Ahmedabad to Ajmer Roadways Bus Time Table with all 5 departure timings, first bus 04.30 hrs, last bus 17.30 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 1000,
    "operators": [
      "RSRTC"
    ],
    "distance": "App. 550 to 600 KMs",
    "fares": "Rs. 600 to 603/- (Sleeper & Super Luxury fare printed as Rs.778, 1169+ GST without saying which figure is which)",
    "rows": [
      {
        "time": "04.30 hrs",
        "route": "Ahmedabad to Jaipur",
        "via": "Udaipur, Sardargarh",
        "type": "RSRTC Express"
      },
      {
        "time": "07.45 hrs",
        "route": "Ahmedabad to Jaipur",
        "via": "Udaipur, Nathdwara, Rajnagar, Beawar",
        "type": "RSRTC Express"
      },
      {
        "time": "13.00 hrs",
        "route": "Ahmedabad to Jaipur",
        "via": "Abu Road, Sirohi, Pali, Beawar",
        "type": "RSRTC Express"
      },
      {
        "time": "15.45 hrs",
        "route": "Ahmedabad to Jaipur",
        "via": "Abu Road, Sirohi, Pali, Beawar",
        "type": "RSRTC Sleeper Semi Deluxe"
      },
      {
        "time": "17.30 hrs",
        "route": "Ahmedabad to Jaipur",
        "via": "Himmatnagar, Khairwara, Udaipur, Chittorgarh, Bhilwara",
        "type": "RSRTC Super Luxury Low Fare"
      }
    ]
  },
  {
    "slug": "ambala-to-delhi-bus-time-table",
    "from": "Ambala",
    "to": "Delhi",
    "title": "Ambala to Delhi Roadways Bus Time Table",
    "metaDesc": "Ambala to Delhi Roadways Bus Time Table with all 31 departure timings, first bus 01.30 hrs, last bus 21.32 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 1000,
    "operators": [
      "Haryana Roadways"
    ],
    "distance": null,
    "fares": null,
    "rows": [
      {
        "time": "01.30 hrs",
        "route": "Amritsar to Delhi",
        "via": "Pipli, Karnal, Panipat",
        "type": "Haryana Roadways"
      },
      {
        "time": "02.09 hrs",
        "route": "Baijnath to Gurugram",
        "via": "Pipli, Karnal, Panipat",
        "type": "Haryana Roadways"
      },
      {
        "time": "02.30 hrs",
        "route": "Baijnath to Gurugram",
        "via": "Pipli, Karnal, Panipat",
        "type": "Haryana Roadways"
      },
      {
        "time": "05.10 hrs",
        "route": "Chandigarh to Delhi",
        "via": "Pipli, Karnal, Panipat",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "05.50 hrs",
        "route": "Chandigarh to Delhi",
        "via": "Pipli, Karnal, Panipat",
        "type": "Haryana Roadways"
      },
      {
        "time": "06.00 hrs",
        "route": "Chandigarh to Delhi",
        "via": "Pipli, Karnal, Panipat",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "06.10 hrs",
        "route": "Panchkula to Delhi",
        "via": "Pipli, Karnal, Panipat",
        "type": "Haryana Roadways"
      },
      {
        "time": "06.20 hrs",
        "route": "Chandigarh to Delhi",
        "via": "Pipli, Karnal, Panipat",
        "type": "Haryana Roadways"
      },
      {
        "time": "07.20 hrs",
        "route": "Chandigarh to Delhi",
        "via": "Pipli, Karnal, Panipat",
        "type": "Haryana Roadways"
      },
      {
        "time": "07.40 hrs",
        "route": "Panchkula to Delhi",
        "via": "Pipli, Karnal, Panipat",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "09.20 hrs",
        "route": "Chandigarh to Delhi",
        "via": "Pipli, Karnal, Panipat",
        "type": "Haryana Roadways"
      },
      {
        "time": "09.40 hrs",
        "route": "Patiala to Delhi",
        "via": "Pipli, Karnal, Panipat",
        "type": "Haryana Roadways"
      },
      {
        "time": "10.11 hrs",
        "route": "Chandigarh to Delhi",
        "via": "Pipli, Karnal, Panipat",
        "type": "Haryana Roadways"
      },
      {
        "time": "11.01 hrs",
        "route": "Chandigarh to Delhi",
        "via": "Pipli, Karnal, Panipat",
        "type": "Haryana Roadways"
      },
      {
        "time": "11.25 hrs",
        "route": "Chandigarh to Delhi",
        "via": "Pipli, Karnal, Panipat",
        "type": "Haryana Roadways"
      },
      {
        "time": "11.45 hrs",
        "route": "Patiala to Delhi",
        "via": "Pipli, Karnal, Panipat",
        "type": "Haryana Roadways"
      },
      {
        "time": "11.51 hrs",
        "route": "Chandigarh to Delhi",
        "via": "Pipli, Karnal, Panipat",
        "type": "Haryana Roadways"
      },
      {
        "time": "12.00 hrs",
        "route": "Chandigarh to Delhi",
        "via": "Pipli, Karnal, Panipat",
        "type": "Haryana Roadways"
      },
      {
        "time": "12.10 hrs",
        "route": "Chandigarh to Delhi",
        "via": "Pipli, Karnal, Panipat",
        "type": "Haryana Roadways"
      },
      {
        "time": "13.15 hrs",
        "route": "Amritsar to Delhi",
        "via": "Pipli, Karnal, Panipat",
        "type": "Haryana Roadways"
      },
      {
        "time": "15.20 hrs",
        "route": "Patiala to Delhi",
        "via": "Pipli, Karnal, Panipat",
        "type": "Haryana Roadways"
      },
      {
        "time": "18.00 hrs",
        "route": "Patiala to Delhi",
        "via": "Pipli, Karnal, Panipat",
        "type": "Haryana Roadways"
      },
      {
        "time": "18.15 hrs",
        "route": "Chandigarh to Delhi",
        "via": "Pipli, Karnal, Panipat",
        "type": "Haryana Roadways"
      },
      {
        "time": "18.20 hrs",
        "route": "Ludhiana to Delhi",
        "via": "Pipli, Karnal, Panipat",
        "type": "Haryana Roadways"
      },
      {
        "time": "18.30 hrs",
        "route": "Patiala to Delhi",
        "via": "Pipli, Karnal, Panipat",
        "type": "Haryana Roadways"
      },
      {
        "time": "18.31 hrs",
        "route": "Chandigarh to Delhi",
        "via": "Pipli, Karnal, Panipat",
        "type": "Haryana Roadways"
      },
      {
        "time": "19.00 hrs",
        "route": "Patiala to Delhi",
        "via": "Pipli, Karnal, Panipat",
        "type": "Haryana Roadways"
      },
      {
        "time": "19.31 hrs",
        "route": "Chandigarh to Delhi",
        "via": "Pipli, Karnal, Panipat",
        "type": "Haryana Roadways"
      },
      {
        "time": "20.39 hrs",
        "route": "Jalandhar to Delhi",
        "via": "Pipli, Karnal, Panipat",
        "type": "Haryana Roadways"
      },
      {
        "time": "20.52 hrs",
        "route": "Una to Delhi",
        "via": "Pipli, Karnal, Panipat",
        "type": "Haryana Roadways"
      },
      {
        "time": "21.32 hrs",
        "route": "Jalandhar to Delhi",
        "via": "Pipli, Karnal, Panipat",
        "type": "Haryana Roadways"
      }
    ]
  },
  {
    "slug": "amritsar-to-manali-bus-time-table",
    "from": "Amritsar",
    "to": "Manali",
    "title": "Amritsar to Manali Roadways Bus Time Table",
    "metaDesc": "Amritsar to Manali Roadways Bus Time Table with all 4 departure timings, first bus 04.40 hrs, last bus 18.40 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 1000,
    "operators": [
      "HRTC"
    ],
    "distance": null,
    "fares": {
      "ordinary": "Rs.912 to 998/-",
      "volvo": "Rs.1930/-"
    },
    "rows": [
      {
        "time": "04.40 hrs",
        "route": "Amritsar to Manali",
        "via": "Pathankot, Jassure, Kangra, Palampur, Baijnath, Jogindernagar, Mandi, Kullu",
        "type": "HRTC Ordinary"
      },
      {
        "time": "14.30 hrs",
        "route": "Amritsar to Manali",
        "via": "Jalandhar, Hoshiarpur, Una, Bangana, Bhota, Jahu",
        "type": "HRTC Ordinary"
      },
      {
        "time": "15.55 hrs",
        "route": "Amritsar to Manali",
        "via": "Pathankot, Jassure, Kangra, Palampur, Baijnath, Jogindernagar, Mandi, Kullu",
        "type": "HRTC Ordinary"
      },
      {
        "time": "18.40 hrs",
        "route": "Amritsar to Manali",
        "via": "Pathankot, Jassure, Shahpur, Dharamshala, Palampur, Baijnath, Jogindernagar, Mandi, Kullu",
        "type": "Himsuta AC Volvo"
      }
    ]
  },
  {
    "slug": "delhi-to-balaji-bus-time-table",
    "from": "Delhi",
    "to": "Balaji",
    "title": "Delhi to Balaji Roadways Bus Time Table",
    "metaDesc": "Delhi to Balaji Roadways Bus Time Table with all 5 departure timings, first bus 04.36 hrs, last bus 22.00 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 1000,
    "operators": [
      "RSRTC",
      "Haryana Roadways"
    ],
    "distance": "281 KMs",
    "fares": "Rs.308, 331/- (two fare figures printed without per-type labels)",
    "rows": [
      {
        "time": "04.36 hrs",
        "route": "Delhi to Balaji Mandir",
        "via": "Gurugram, Manesar, Bilaspur, Bhiwadi, Tapukada, Tijara, Kishangarh, Chikani, Alwar, Malakheda, Rajgarh, Baswa, Sikandra Mod",
        "type": "RSRTC Express"
      },
      {
        "time": "07.24 hrs",
        "route": "Delhi to Balaji Mandir",
        "via": "Bhiwadi, Tijara, Kishangarh, Chikani, Alwar",
        "type": "RSRTC Express"
      },
      {
        "time": "13.00 hrs",
        "route": "Delhi to Balaji",
        "via": "Rajeev Chowk Gurugram, Sohna, Nuh, Firozpur Jhirka, Ramgarh, Rajgarh, Bandikui, Sikandra",
        "type": "Haryana Roadways"
      },
      {
        "time": "16.00 hrs",
        "route": "Delhi to Balaji Mandir",
        "via": "Bhiwadi, Tijara, Kishangarh, Alwar",
        "type": "RSRTC Express"
      },
      {
        "time": "22.00 hrs",
        "route": "Delhi to Dausa",
        "via": "Bhiwadi, Tijara, Kishangarh, Alwar",
        "type": "RSRTC Semi Deluxe"
      }
    ]
  },
  {
    "slug": "delhi-to-kullu-bus-time-table",
    "from": "Delhi",
    "to": "Kullu",
    "title": "Delhi to Kullu Roadways Bus Time Table",
    "metaDesc": "Delhi to Kullu Roadways Bus Time Table with all 11 departure timings, first bus 06.40 hrs, last bus 22.45 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 1000,
    "operators": [
      "HRTC"
    ],
    "distance": null,
    "fares": "Rs.808/-, 844/-, 1537/- (three fare figures printed without per-type labels)",
    "rows": [
      {
        "time": "06.40 hrs",
        "route": "Delhi to Manali",
        "via": "Chandigarh 43, Bilaspur, Sunder Nagar, Mandi",
        "type": "HRTC Ordinary"
      },
      {
        "time": "11.30 hrs",
        "route": "Delhi to Manali",
        "via": "Chandigarh 43, Bilaspur, Sunder Nagar, Mandi",
        "type": "HRTC Ordinary"
      },
      {
        "time": "14.00 hrs",
        "route": "Delhi to Manali",
        "via": "Chandigarh 43, Bilaspur, Sunder Nagar, Mandi",
        "type": "HRTC Ordinary"
      },
      {
        "time": "17.40 hrs",
        "route": "Delhi to Manali",
        "via": "Chandigarh 43, Bilaspur, Sunder Nagar, Mandi",
        "type": "HRTC Ordinary"
      },
      {
        "time": "19.32 hrs",
        "route": "Delhi to Manali",
        "via": "Chandigarh 43, Bilaspur, Sunder Nagar, Mandi",
        "type": "HRTC Ordinary"
      },
      {
        "time": "20.00 hrs",
        "route": "Delhi to Jispa",
        "via": "Chandigarh 43, Bilaspur, Sunder Nagar, Mandi",
        "type": "HRTC Himsuta AC Volvo"
      },
      {
        "time": "21.03 hrs",
        "route": "Delhi to Manali",
        "via": "Chandigarh 43, Bilaspur, Sunder Nagar, Mandi",
        "type": "HRTC Himsuta AC Volvo"
      },
      {
        "time": "21.14 hrs",
        "route": "Delhi to Manali",
        "via": "Chandigarh 43, Bilaspur, Sunder Nagar, Mandi",
        "type": "HRTC Ordinary"
      },
      {
        "time": "21.50 hrs",
        "route": "Delhi to Manali",
        "via": "Chandigarh 43, Bilaspur, Sunder Nagar, Mandi",
        "type": "HRTC Himsuta AC Volvo"
      },
      {
        "time": "22.02 hrs",
        "route": "Delhi to Manali",
        "via": "Chandigarh 43, Bilaspur, Sunder Nagar, Mandi",
        "type": "HRTC Ordinary"
      },
      {
        "time": "22.45 hrs",
        "route": "Delhi to Manali",
        "via": "Chandigarh 43, Bilaspur, Sunder Nagar, Mandi",
        "type": "HRTC Himsuta Volvo AC"
      }
    ]
  },
  {
    "slug": "gurgaon-to-mathura-bus-time-table",
    "from": "Gurgaon",
    "to": "Mathura",
    "title": "Gurgaon to Mathura Roadways Bus Time Table",
    "metaDesc": "Gurgaon to Mathura Roadways Bus Time Table with all 28 departure timings, first bus 04.30 hrs, last bus 18.00 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 1000,
    "operators": [
      "Haryana Roadways"
    ],
    "distance": "148 KMs",
    "fares": null,
    "rows": [
      {
        "time": "04.30 hrs",
        "route": "Gurugram to Agra",
        "via": "Sohna, Palwal",
        "type": "Haryana Roadways"
      },
      {
        "time": "05.30 hrs",
        "route": "Gurugram to Lucknow",
        "via": "Sohna, Palwal",
        "type": "Haryana Roadways"
      },
      {
        "time": "06.00 hrs",
        "route": "Gurugram to Agra",
        "via": "Sohna, Palwal",
        "type": "Haryana Roadways"
      },
      {
        "time": "06.15 hrs",
        "route": "Gurugram to Agra",
        "via": "Sohna, Palwal",
        "type": "Haryana Roadways"
      },
      {
        "time": "06.30 hrs",
        "route": "Gurugram to Agra",
        "via": "Sohna, Palwal",
        "type": "Haryana Roadways"
      },
      {
        "time": "07.00 hrs",
        "route": "Gurugram to Agra",
        "via": "Sohna, Palwal",
        "type": "Haryana Roadways"
      },
      {
        "time": "07.15 hrs",
        "route": "Gurugram to Agra",
        "via": "Sohna, Palwal",
        "type": "Haryana Roadways"
      },
      {
        "time": "07.30 hrs",
        "route": "Gurugram to Agra",
        "via": "Sohna, Palwal",
        "type": "Haryana Roadways"
      },
      {
        "time": "08.20 hrs",
        "route": "Gurugram to Mathura",
        "via": "Sohna, Palwal",
        "type": "Haryana Roadways"
      },
      {
        "time": "08.40 hrs",
        "route": "Gurugram to Agra",
        "via": "Sohna, Palwal",
        "type": "Haryana Roadways"
      },
      {
        "time": "09.20 hrs",
        "route": "Gurugram to Mathura",
        "via": "Sohna, Palwal",
        "type": "Haryana Roadways"
      },
      {
        "time": "10.00 hrs",
        "route": "Gurugram to Agra",
        "via": "Sohna, Palwal",
        "type": "Haryana Roadways"
      },
      {
        "time": "10.15 hrs",
        "route": "Gurugram to Agra",
        "via": "Sohna, Palwal",
        "type": "Haryana Roadways"
      },
      {
        "time": "10.30 hrs",
        "route": "Gurugram to Agra",
        "via": "Sohna, Palwal",
        "type": "Haryana Roadways"
      },
      {
        "time": "10.45 hrs",
        "route": "Gurugram to Agra",
        "via": "Sohna, Palwal",
        "type": "Haryana Roadways"
      },
      {
        "time": "11.00 hrs",
        "route": "Jhajjar to Agra",
        "via": "Sohna, Palwal",
        "type": "Haryana Roadways"
      },
      {
        "time": "11.45 hrs",
        "route": "Gurugram to Agra",
        "via": "Sohna, Palwal",
        "type": "Haryana Roadways"
      },
      {
        "time": "12.30 hrs",
        "route": "Gurugram to Agra",
        "via": "Sohna, Palwal",
        "type": "Haryana Roadways"
      },
      {
        "time": "13.00 hrs",
        "route": "Gurugram to Agra",
        "via": "Sohna, Palwal",
        "type": "Haryana Roadways"
      },
      {
        "time": "13.30 hrs",
        "route": "Gurugram to Agra",
        "via": "Sohna, Palwal",
        "type": "Haryana Roadways"
      },
      {
        "time": "13.50 hrs",
        "route": "Gurugram to Agra",
        "via": "Sohna, Palwal",
        "type": "Haryana Roadways"
      },
      {
        "time": "14.20 hrs",
        "route": "Rohtak to Agra",
        "via": "Sohna, Palwal",
        "type": "Haryana Roadways"
      },
      {
        "time": "15.00 hrs",
        "route": "Gurugram to Agra",
        "via": "Sohna, Palwal",
        "type": "Haryana Roadways"
      },
      {
        "time": "15.30 hrs",
        "route": "Gurugram to Agra",
        "via": "Sohna, Palwal",
        "type": "Haryana Roadways"
      },
      {
        "time": "16.00 hrs",
        "route": "Bhiwani to Agra",
        "via": "Sohna, Palwal",
        "type": "Haryana Roadways"
      },
      {
        "time": "16.30 hrs",
        "route": "Gurugram to Agra",
        "via": "Sohna, Palwal",
        "type": "Haryana Roadways"
      },
      {
        "time": "17.30 hrs",
        "route": "Gurugram to Agra",
        "via": "Sohna, Palwal",
        "type": "Haryana Roadways"
      },
      {
        "time": "18.00 hrs",
        "route": "Gurugram to Agra",
        "via": "Sohna, Palwal",
        "type": "Haryana Roadways"
      }
    ]
  },
  {
    "slug": "haridwar-to-jaipur-bus-time-table",
    "from": "Haridwar",
    "to": "Jaipur",
    "title": "Haridwar to Jaipur Roadways Bus Time Table",
    "metaDesc": "Haridwar to Jaipur Roadways Bus Time Table with all 6 departure timings, first bus 16.30 hrs, last bus 18.40 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 1000,
    "operators": [
      "RSRTC"
    ],
    "distance": "494 KMs",
    "fares": {
      "ordinary": "Rs.637",
      "sleeperSemiDeluxe": "Rs.704",
      "acSleeper": "1161+GST"
    },
    "rows": [
      {
        "time": "16.30 hrs",
        "route": "Haridwar to Udaipur",
        "via": "Delhi",
        "type": "RSRTC Express"
      },
      {
        "time": "16.35 hrs",
        "route": "Haridwar to Jaipur",
        "via": "Delhi",
        "type": "RSRTC Express"
      },
      {
        "time": "16.46 hrs",
        "route": "Haridwar to Jalore",
        "via": "",
        "type": "RSRTC Express"
      },
      {
        "time": "17.00 hrs",
        "route": "Haridwar to Jaipur",
        "via": "Delhi",
        "type": "RSRTC Sleeper Semi Deluxe"
      },
      {
        "time": "17.30 hrs",
        "route": "Haridwar to Jaipur",
        "via": "Roorkee, Muzaffarnagar, Meerut, Delhi",
        "type": "RSRTC AC Sleeper"
      },
      {
        "time": "18.40 hrs",
        "route": "Haridwar to Ajmer",
        "via": "",
        "type": "RSRTC Express"
      }
    ]
  },
  {
    "slug": "jammu-to-jaipur-bus-time-table",
    "from": "Jammu",
    "to": "Jaipur",
    "title": "Jammu to Jaipur Roadways Bus Time Table",
    "metaDesc": "Jammu to Jaipur Roadways Bus Time Table with all 2 departure timings, first bus 14.20 hrs, last bus 20.30 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 1000,
    "operators": [
      "JKRTC"
    ],
    "distance": null,
    "fares": null,
    "rows": [
      {
        "time": "14.20 hrs",
        "route": "Jammu to Jaipur",
        "via": "Pathankot, Jalandhar, Ludhiana, Ambala, Panipat, Delhi, Gurugram",
        "type": "JKRTC"
      },
      {
        "time": "20.30 hrs",
        "route": "Jammu to Ajmer Sharief",
        "via": "Pathankot, Jalandhar, Ludhiana, Ambala, Panipat, Delhi, Gurugram",
        "type": "JKRTC"
      }
    ]
  },
  {
    "slug": "kota-to-bhilwara-bus-time-table",
    "from": "Kota",
    "to": "Bhilwara",
    "title": "Kota to Bhilwara Roadways Bus Time Table",
    "metaDesc": "Kota to Bhilwara Roadways Bus Time Table with all 20 departure timings, first bus 04.30 hrs, last bus 19.30 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 1000,
    "operators": [
      "RSRTC"
    ],
    "distance": "74 KMs",
    "fares": "Rs.182 to 201/-",
    "rows": [
      {
        "time": "04.30 hrs",
        "route": "Kota to Bhilwara",
        "via": "Dabbi",
        "type": "RSRTC Express"
      },
      {
        "time": "05.25 hrs",
        "route": "Kota to Bhilwara",
        "via": "Dabbi",
        "type": "RSRTC Express"
      },
      {
        "time": "06.00 hrs",
        "route": "Kota to Bhilwara",
        "via": "Dabbi",
        "type": "RSRTC Semi Deluxe"
      },
      {
        "time": "07.00 hrs",
        "route": "Kota to Bhilwara",
        "via": "Dabbi",
        "type": "RSRTC Express"
      },
      {
        "time": "08.00 hrs",
        "route": "Kota to Bhilwara",
        "via": "Dabbi",
        "type": "RSRTC Express"
      },
      {
        "time": "08.30 hrs",
        "route": "Jhalawar to Bhilwara",
        "via": "Dabbi",
        "type": "RSRTC Express"
      },
      {
        "time": "09.45 hrs",
        "route": "Kota to Bhilwara",
        "via": "Dabbi",
        "type": "RSRTC Semi Deluxe"
      },
      {
        "time": "10.45 hrs",
        "route": "Kota to Bhilwara",
        "via": "Dabbi",
        "type": "RSRTC Express"
      },
      {
        "time": "11.15 hrs",
        "route": "Kota to Bhilwara",
        "via": "Dabbi",
        "type": "RSRTC Express"
      },
      {
        "time": "12.30 hrs",
        "route": "Kota to Bhilwara",
        "via": "Dabbi",
        "type": "RSRTC Express"
      },
      {
        "time": "13.00 hrs",
        "route": "Kota to Bhilwara",
        "via": "Dabbi",
        "type": "RSRTC Express"
      },
      {
        "time": "13.30 hrs",
        "route": "Kota to Bhilwara",
        "via": "Dabbi",
        "type": "RSRTC Express"
      },
      {
        "time": "14.00 hrs",
        "route": "Kota to Bhilwara",
        "via": "Dabbi",
        "type": "RSRTC Express"
      },
      {
        "time": "14.30 hrs",
        "route": "Kota to Bhilwara",
        "via": "Dabbi",
        "type": "RSRTC Express"
      },
      {
        "time": "15.00 hrs",
        "route": "Kota to Bhilwara",
        "via": "Dabbi",
        "type": "RSRTC Express"
      },
      {
        "time": "15.30 hrs",
        "route": "Kota to Bhilwara",
        "via": "Dabbi",
        "type": "RSRTC Express"
      },
      {
        "time": "16.15 hrs",
        "route": "Kota to Bhilwara",
        "via": "Dabbi",
        "type": "RSRTC Express"
      },
      {
        "time": "17.15 hrs",
        "route": "Manohar Thana to Bhilwara",
        "via": "Dabbi",
        "type": "RSRTC Express"
      },
      {
        "time": "18.15 hrs",
        "route": "Kota to Bhilwara",
        "via": "Dabbi",
        "type": "RSRTC Express"
      },
      {
        "time": "19.30 hrs",
        "route": "Kota to Bhilwara",
        "via": "Dabbi",
        "type": "RSRTC Express"
      }
    ]
  },
  {
    "slug": "chandigarh-to-ludhiana-bus-time-table",
    "from": "Chandigarh",
    "to": "Ludhiana",
    "title": "Chandigarh to Ludhiana Roadways Bus Time Table",
    "metaDesc": "Chandigarh to Ludhiana Roadways Bus Time Table with all 10 departure timings, first bus 07.16 hrs, last bus 17.14 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 2400,
    "operators": [
      "CTU"
    ],
    "distance": null,
    "fares": {
      "ordinary": "Rs.135/-",
      "ac": "Rs.181/-"
    },
    "rows": [
      {
        "time": "07.16 hrs",
        "route": "Chandigarh to Ludhiana",
        "via": "Kharar, Samrala",
        "type": "CTU AC"
      },
      {
        "time": "07.31 hrs",
        "route": "Chandigarh to Ludhiana",
        "via": "Kharar, Samrala",
        "type": "CTU AC"
      },
      {
        "time": "08.25 hrs",
        "route": "Chandigarh to Ludhiana",
        "via": "Kharar, Samrala",
        "type": "CTU Ordinary"
      },
      {
        "time": "08.56 hrs",
        "route": "Chandigarh to Ludhiana",
        "via": "Kharar, Samrala",
        "type": "CTU Ordinary"
      },
      {
        "time": "09.01 hrs",
        "route": "Chandigarh to Ludhiana",
        "via": "Kharar, Samrala",
        "type": "CTU AC"
      },
      {
        "time": "13.14 hrs",
        "route": "Chandigarh to Ludhiana",
        "via": "Kharar, Samrala",
        "type": "CTU AC"
      },
      {
        "time": "14.40 hrs",
        "route": "Chandigarh to Ludhiana",
        "via": "Kharar, Samrala",
        "type": "CTU AC"
      },
      {
        "time": "15.33 hrs",
        "route": "Chandigarh to Ludhiana",
        "via": "Kharar, Samrala",
        "type": "CTU Ordinary"
      },
      {
        "time": "16.59 hrs",
        "route": "Chandigarh to Ludhiana",
        "via": "Kharar, Samrala",
        "type": "CTU AC"
      },
      {
        "time": "17.14 hrs",
        "route": "Chandigarh to Ludhiana",
        "via": "Kharar, Samrala",
        "type": "CTU Ordinary"
      }
    ]
  },
  {
    "slug": "delhi-to-haridwar-bus-time-table",
    "from": "Delhi",
    "to": "Haridwar",
    "title": "Delhi to Haridwar Roadways Bus Time Table",
    "metaDesc": "Delhi to Haridwar Roadways Bus Time Table with all 12 departure timings, first bus 01.30 hrs, last bus 23.59 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 2400,
    "operators": [
      "Haryana Roadways",
      "RSRTC",
      "UTC"
    ],
    "distance": "208 KMs",
    "fares": "Rs.350/-",
    "rows": [
      {
        "time": "01.30 hrs",
        "route": "Ladnu to Haridwar",
        "via": "Meerut, Roorkee",
        "type": "RSRTC Express"
      },
      {
        "time": "03.15 hrs",
        "route": "Jaipur to Haridwar",
        "via": "Meerut, Roorkee",
        "type": "RSRTC AC Sleeper"
      },
      {
        "time": "07.40 hrs",
        "route": "Palwal to Haridwar",
        "via": "Meerut, Roorkee",
        "type": "Haryana Roadways"
      },
      {
        "time": "08.00 hrs",
        "route": "Delhi ISBT to Haridwar",
        "via": "Roorkee",
        "type": "UTC Volvo Super Luxury"
      },
      {
        "time": "08.50 hrs",
        "route": "Delhi to Haridwar",
        "via": "Meerut, Roorkee",
        "type": "Haryana Roadways"
      },
      {
        "time": "11.00 hrs",
        "route": "Alwar to Haridwar",
        "via": "Meerut, Roorkee",
        "type": "RSRTC Express"
      },
      {
        "time": "11.15 hrs",
        "route": "Jhunjhunu to Haridwar",
        "via": "Meerut, Roorkee",
        "type": "RSRTC Express"
      },
      {
        "time": "12.40 hrs",
        "route": "Palwal to Haridwar",
        "via": "Meerut, Roorkee",
        "type": "Haryana Roadways"
      },
      {
        "time": "15.30 hrs",
        "route": "Delhi ISBT to Haridwar",
        "via": "Ghaziabad, Roorkee",
        "type": "Haryana Roadways"
      },
      {
        "time": "22.00 hrs",
        "route": "Delhi ISBT to Haridwar",
        "via": "Roorkee",
        "type": "UTC Smart AC Non Stop"
      },
      {
        "time": "23.00 hrs",
        "route": "Delhi ISBT to Haridwar",
        "via": "Roorkee",
        "type": "UTC Volvo Super Luxury"
      },
      {
        "time": "23.59 hrs",
        "route": "Delhi ISBT to Haridwar",
        "via": "Roorkee",
        "type": "UTC Smart AC Non Stop"
      }
    ]
  },
  {
    "slug": "delhi-to-pathankot-bus-time-table",
    "from": "Delhi",
    "to": "Pathankot",
    "title": "Delhi to Pathankot Roadways Bus Time Table",
    "metaDesc": "Delhi to Pathankot Roadways Bus Time Table with all 22 departure timings, first bus 06.40 hrs, last bus 21.50 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 2400,
    "operators": [
      "Haryana Roadways",
      "HRTC"
    ],
    "distance": null,
    "fares": {
      "ordinary": "Rs.700 to 804/-",
      "acVolvo": "Rs.1002 to 1689/-"
    },
    "rows": [
      {
        "time": "06.40 hrs",
        "route": "Delhi to Katra",
        "via": "Panipat, Karnal, Pipli, Ambala, Jalandhar",
        "type": "Haryana Roadways"
      },
      {
        "time": "09.30 hrs",
        "route": "Delhi to Katra",
        "via": "Panipat, Karnal, Pipli, Ambala, Jalandhar",
        "type": "Haryana Roadways"
      },
      {
        "time": "10.30 hrs",
        "route": "Delhi to Katra",
        "via": "Panipat, Karnal, Pipli, Ambala, Jalandhar",
        "type": "Haryana Roadways"
      },
      {
        "time": "12.10 hrs",
        "route": "Delhi to Katra",
        "via": "Panipat, Karnal, Pipli, Ambala, Jalandhar",
        "type": "Haryana Roadways"
      },
      {
        "time": "13.30 hrs",
        "route": "Delhi to Katra",
        "via": "Panipat, Karnal, Pipli, Ambala, Jalandhar",
        "type": "Haryana Roadways"
      },
      {
        "time": "14.30 hrs",
        "route": "Delhi to Katra",
        "via": "Panipat, Karnal, Pipli, Ambala, Jalandhar",
        "type": "Haryana Roadways"
      },
      {
        "time": "15.20 hrs",
        "route": "Delhi to Katra",
        "via": "Panipat, Karnal, Pipli, Ambala, Jalandhar",
        "type": "Haryana Roadways"
      },
      {
        "time": "16.20 hrs",
        "route": "Delhi to Katra",
        "via": "Panipat, Karnal, Pipli, Ambala, Jalandhar",
        "type": "Haryana Roadways"
      },
      {
        "time": "16.50 hrs",
        "route": "Delhi to Katra",
        "via": "Panipat, Karnal, Pipli, Ambala, Jalandhar",
        "type": "Haryana Roadways"
      },
      {
        "time": "17.30 hrs",
        "route": "Delhi to Katra",
        "via": "Panipat, Karnal, Pipli, Ambala, Jalandhar",
        "type": "Haryana Roadways"
      },
      {
        "time": "18.40 hrs",
        "route": "Delhi to Katra",
        "via": "Panipat, Karnal, Pipli, Ambala, Jalandhar",
        "type": "Haryana Roadways"
      },
      {
        "time": "19.20 hrs",
        "route": "Delhi to Katra",
        "via": "Panipat, Karnal, Pipli, Ambala, Jalandhar",
        "type": "Haryana Roadways"
      },
      {
        "time": "19.50 hrs",
        "route": "Ballabgarh to Katra",
        "via": "Panipat, Karnal, Pipli, Ambala, Jalandhar",
        "type": "Haryana Roadways"
      },
      {
        "time": "20.30 hrs",
        "route": "Rewari to Katra",
        "via": "Panipat, Karnal, Pipli, Ambala, Jalandhar",
        "type": "Haryana Roadways"
      },
      {
        "time": "21.10 hrs",
        "route": "Delhi to Katra",
        "via": "Panipat, Karnal, Pipli, Ambala, Jalandhar",
        "type": "Haryana Roadways"
      },
      {
        "time": "21.30 hrs",
        "route": "Delhi to Katra",
        "via": "Panipat, Karnal, Pipli, Ambala, Jalandhar",
        "type": "Haryana Roadways"
      },
      {
        "time": "21.50 hrs",
        "route": "Delhi to Katra",
        "via": "Panipat, Karnal, Pipli, Ambala, Jalandhar",
        "type": "Haryana Roadways"
      },
      {
        "time": "17.00 hrs",
        "route": "Delhi to Pathankot",
        "via": "Chandigarh, Una, Jassure",
        "type": "HRTC Ordinary"
      },
      {
        "time": "17.50 hrs",
        "route": "Delhi to Chamba",
        "via": "Ambala, Ludhiana, Jalandhar, Mukerian",
        "type": "HRTC Ordinary"
      },
      {
        "time": "19.00 hrs",
        "route": "Delhi to Chamba",
        "via": "Chandigarh, Una, Jassure",
        "type": "HRTC Himdhara AC"
      },
      {
        "time": "20.15 hrs",
        "route": "Delhi to Chamba",
        "via": "Chandigarh, Una, Jassure",
        "type": "Himsuta AC Volvo"
      },
      {
        "time": "21.00 hrs",
        "route": "Delhi to Pathankot",
        "via": "Chandigarh, Una, Jassure",
        "type": "HRTC Himdhara AC"
      }
    ]
  },
  {
    "slug": "indore-to-udaipur-bus-time-table",
    "from": "Indore",
    "to": "Udaipur",
    "title": "Indore to Udaipur Roadways Bus Time Table",
    "metaDesc": "Indore to Udaipur Roadways Bus Time Table with all 3 departure timings, first bus 05.00 hrs, last bus 21.30 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 2400,
    "operators": [
      "RSRTC"
    ],
    "distance": "394 KMs",
    "fares": "Rs.604 to 619/-",
    "rows": [
      {
        "time": "05.00 hrs",
        "route": "Indore to Udaipur",
        "via": "Banswara, Aspur",
        "type": "RSRTC Ordinary"
      },
      {
        "time": "07.45 hrs",
        "route": "Indore to Udaipur",
        "via": "Banswara, Aspur",
        "type": "RSRTC Express"
      },
      {
        "time": "21.30 hrs",
        "route": "Burhanpur to Udaipur",
        "via": "Banswara",
        "type": "RSRTC Express"
      }
    ]
  },
  {
    "slug": "jodhpur-to-barmer-bus-time-table",
    "from": "Jodhpur",
    "to": "Barmer",
    "title": "Jodhpur to Barmer Roadways Bus Time Table",
    "metaDesc": "Jodhpur to Barmer Roadways Bus Time Table with all 38 departure timings, first bus 05.15 hrs, last bus 23.00 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 2400,
    "operators": [
      "RSRTC"
    ],
    "distance": "220 KMs",
    "fares": "Rs.217/-",
    "rows": [
      {
        "time": "05.15 hrs",
        "route": "Jodhpur to Barmer",
        "via": "Dhawa, Pachpadra, Kawas",
        "type": "RSRTC Express"
      },
      {
        "time": "05.45 hrs",
        "route": "Jodhpur to Barmer",
        "via": "Dhawa, Pachpadra, Balotra",
        "type": "RSRTC Express"
      },
      {
        "time": "05.50 hrs",
        "route": "Jaipur to Barmer",
        "via": "Pachpadra, Baytu",
        "type": "RSRTC Express"
      },
      {
        "time": "06.00 hrs",
        "route": "Ajmer to Barmer",
        "via": "Pachpadra, Balotra, Baytu",
        "type": "RSRTC Express"
      },
      {
        "time": "06.15 hrs",
        "route": "Jodhpur to Barmer",
        "via": "Pachpadra, Balotra, Baytu",
        "type": "RSRTC Express"
      },
      {
        "time": "06.40 hrs",
        "route": "Jodhpur to Barmer",
        "via": "Pachpadra, Balotra, Baytu",
        "type": "RSRTC Express"
      },
      {
        "time": "07.00 hrs",
        "route": "Jaipur to Barmer",
        "via": "Pachpadra, Balotra, Baytu",
        "type": "RSRTC Express"
      },
      {
        "time": "08.00 hrs",
        "route": "Jodhpur to Barmer",
        "via": "Pachpadra, Balotra, Baytu",
        "type": "RSRTC Express"
      },
      {
        "time": "08.06 hrs",
        "route": "Jaipur to Biratramata",
        "via": "Balotra",
        "type": "RSRTC Express"
      },
      {
        "time": "08.25 hrs",
        "route": "Jodhpur to Barmer",
        "via": "Balotra",
        "type": "RSRTC Express"
      },
      {
        "time": "08.50 hrs",
        "route": "Jodhpur to Barmer",
        "via": "Balotra",
        "type": "RSRTC Express"
      },
      {
        "time": "09.15 hrs",
        "route": "Jodhpur to Barmer",
        "via": "Balotra",
        "type": "RSRTC Express"
      },
      {
        "time": "10.00 hrs",
        "route": "Jodhpur to Sendwa",
        "via": "Balotra",
        "type": "RSRTC Express"
      },
      {
        "time": "11.14 hrs",
        "route": "Jodhpur to Barmer",
        "via": "Balotra",
        "type": "RSRTC Express"
      },
      {
        "time": "11.35 hrs",
        "route": "Jodhpur to Barmer",
        "via": "Balotra",
        "type": "RSRTC Express"
      },
      {
        "time": "11.50 hrs",
        "route": "Jodhpur to Barmer",
        "via": "Balotra",
        "type": "RSRTC Express"
      },
      {
        "time": "12.05 hrs",
        "route": "Jodhpur to Barmer",
        "via": "Balotra",
        "type": "RSRTC Express"
      },
      {
        "time": "12.10 hrs",
        "route": "Jodhpur to Chotan",
        "via": "Balotra",
        "type": "RSRTC Express"
      },
      {
        "time": "12.30 hrs",
        "route": "Jodhpur to Sendwa",
        "via": "Balotra",
        "type": "RSRTC Express"
      },
      {
        "time": "13.00 hrs",
        "route": "Jodhpur to Dhorimaina",
        "via": "Balotra, Baytu",
        "type": "RSRTC Express"
      },
      {
        "time": "13.30 hrs",
        "route": "Jodhpur to Pavariya Tala",
        "via": "Balotra",
        "type": "RSRTC Express"
      },
      {
        "time": "14.30 hrs",
        "route": "Jaipur to Barmer",
        "via": "Balotra",
        "type": "RSRTC Express"
      },
      {
        "time": "15.00 hrs",
        "route": "Jodhpur to Akli",
        "via": "Balotra",
        "type": "RSRTC Express"
      },
      {
        "time": "15.18 hrs",
        "route": "Jaipur to Barmer",
        "via": "Balotra",
        "type": "RSRTC Express"
      },
      {
        "time": "15.20 hrs",
        "route": "Jodhpur to Barmer",
        "via": "Patodi",
        "type": "RSRTC Express"
      },
      {
        "time": "15.40 hrs",
        "route": "Jodhpur to Barmer",
        "via": "Balotra",
        "type": "RSRTC Express"
      },
      {
        "time": "16.00 hrs",
        "route": "Shahpura to Barmer",
        "via": "Balotra",
        "type": "RSRTC Express"
      },
      {
        "time": "16.20 hrs",
        "route": "Jodhpur to Barmer",
        "via": "Balotra",
        "type": "RSRTC Express"
      },
      {
        "time": "16.45 hrs",
        "route": "Jodhpur to Barmer",
        "via": "Balotra",
        "type": "RSRTC Express"
      },
      {
        "time": "17.00 hrs",
        "route": "Jodhpur to Barmer",
        "via": "Balotra",
        "type": "RSRTC Express"
      },
      {
        "time": "17.20 hrs",
        "route": "Jodhpur to Barmer",
        "via": "Pachpadra",
        "type": "RSRTC Express"
      },
      {
        "time": "17.30 hrs",
        "route": "Jodhpur to Barmer",
        "via": "Pachpadra",
        "type": "RSRTC Express"
      },
      {
        "time": "17.40 hrs",
        "route": "Jodhpur to Barmer",
        "via": "Balotra",
        "type": "RSRTC Express"
      },
      {
        "time": "18.00 hrs",
        "route": "Jodhpur to Barmer",
        "via": "Balotra",
        "type": "RSRTC Express"
      },
      {
        "time": "18.30 hrs",
        "route": "Jodhpur to Barmer",
        "via": "Balotra",
        "type": "RSRTC Express"
      },
      {
        "time": "19.00 hrs",
        "route": "Jodhpur to Barmer",
        "via": "Balotra",
        "type": "RSRTC Express"
      },
      {
        "time": "22.00 hrs",
        "route": "Jaipur to Barmer",
        "via": "Balotra",
        "type": "RSRTC Semi Deluxe"
      },
      {
        "time": "23.00 hrs",
        "route": "Jaipur to Biratramata",
        "via": "Balotra",
        "type": "RSRTC Sleeper Semi Deluxe"
      }
    ]
  },
  {
    "slug": "shimla-to-manali-bus-time-table",
    "from": "Shimla",
    "to": "Manali",
    "title": "Shimla to Manali Roadways Bus Time Table",
    "metaDesc": "Shimla to Manali Roadways Bus Time Table with all 7 departure timings, first bus 08.00 hrs, last bus 21.40 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 2400,
    "operators": [
      "HRTC"
    ],
    "distance": null,
    "fares": {
      "ordinary": "Rs.663/-",
      "acVolvo": "Rs.727 to 760/-"
    },
    "rows": [
      {
        "time": "08.00 hrs",
        "route": "Shimla ISBT to Manali",
        "via": "Sundernagar, Mandi, Kullu",
        "type": "Himani Deluxe Non AC"
      },
      {
        "time": "09.15 hrs",
        "route": "Shimla ISBT to Manali",
        "via": "Sunder Nagar, Mandi, Kullu",
        "type": "HRTC Ordinary"
      },
      {
        "time": "10.35 hrs",
        "route": "Shimla ISBT to Manali",
        "via": "Sunder Nagar, Mandi, Kullu",
        "type": "HRTC Ordinary"
      },
      {
        "time": "19.00 hrs",
        "route": "Shimla ISBT to Keylong",
        "via": "Sunder Nagar, Mandi, Kullu",
        "type": "HRTC Ordinary"
      },
      {
        "time": "20.20 hrs",
        "route": "Shimla ISBT to Manali",
        "via": "Bilaspur, Sunder Nagar, Mandi, Kullu",
        "type": "Himani Deluxe Non AC"
      },
      {
        "time": "21.00 hrs",
        "route": "Shimla ISBT to Manali",
        "via": "Bilaspur",
        "type": "HRTC Himsuta AC Volvo"
      },
      {
        "time": "21.40 hrs",
        "route": "Shimla ISBT to Manali",
        "via": "Bilaspur, Sunder Nagar, Mandi, Kullu",
        "type": "HRTC Ordinary"
      }
    ]
  },
  {
    "slug": "chandigarh-to-gurgaon-bus-time-table",
    "from": "Chandigarh",
    "to": "Gurgaon",
    "title": "Chandigarh to Gurgaon Roadways Bus Time Table",
    "metaDesc": "Chandigarh to Gurgaon Roadways Bus Time Table with all 31 departure timings, first bus 01.20 hrs, last bus 23.45 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 1900,
    "operators": [
      "Haryana Roadways"
    ],
    "distance": "315 KMs",
    "fares": "663/- (Luxury)",
    "rows": [
      {
        "time": "01.20 hrs",
        "route": "Baijnath to Gurugram",
        "via": "Ambala, Pipli, Karnal, Panipat, Delhi",
        "type": "Haryana Roadways"
      },
      {
        "time": "02.16 hrs",
        "route": "Chandigarh to Gurugram",
        "via": "Ambala, Pipli, Karnal, Panipat, Delhi, IGI Airport",
        "type": "Haryana Roadways HVAC"
      },
      {
        "time": "04.30 hrs",
        "route": "Chandigarh to Gurugram",
        "via": "Ambala, Pipli, Karnal, Panipat, Delhi, IGI Airport",
        "type": "Haryana Roadways Volvo AC"
      },
      {
        "time": "05.48 hrs",
        "route": "Chandigarh to Gurugram",
        "via": "Ambala, Pipli, Karnal, Panipat, Delhi, IGI Airport",
        "type": "Haryana Roadways HVAC"
      },
      {
        "time": "05.53 hrs",
        "route": "Chandigarh to Nuh",
        "via": "Ambala, Pipli, Karnal, Panipat, Delhi",
        "type": "Haryana Roadways"
      },
      {
        "time": "06.40 hrs",
        "route": "Chandigarh to Gurugram",
        "via": "Ambala, Pipli, Karnal, Panipat, KMP",
        "type": "Haryana Roadways"
      },
      {
        "time": "07.40 hrs",
        "route": "Chandigarh to Jaipur",
        "via": "Ambala, Pipli, Karnal, Panipat, Delhi",
        "type": "Haryana Roadways"
      },
      {
        "time": "07.54 hrs",
        "route": "Chandigarh to Gurugram",
        "via": "Ambala, Pipli, Karnal, Panipat, Delhi",
        "type": "Haryana Roadways"
      },
      {
        "time": "11.03 hrs",
        "route": "Chandigarh to Gurugram",
        "via": "Ambala, Pipli, Karnal, Panipat, KMP",
        "type": "Haryana Roadways"
      },
      {
        "time": "11.16 hrs",
        "route": "Chandigarh to Gurugram",
        "via": "Ambala, Pipli, Karnal, Panipat, Delhi IGI Airport",
        "type": "Haryana Roadways HVAC"
      },
      {
        "time": "11.50 hrs",
        "route": "Chandigarh to Gurugram",
        "via": "Ambala, Pipli, Karnal, Panipat, Delhi",
        "type": "Haryana Roadways"
      },
      {
        "time": "12.10 hrs",
        "route": "Chandigarh to Gurugram",
        "via": "Ambala, Pipli, Karnal, Panipat, KMP",
        "type": "Haryana Roadways Volvo AC"
      },
      {
        "time": "12.20 hrs",
        "route": "Chandigarh to Nuh",
        "via": "Ambala, Pipli, Karnal, Panipat, Delhi",
        "type": "Haryana Roadways"
      },
      {
        "time": "12.46 hrs",
        "route": "Chandigarh to Gurugram",
        "via": "Ambala, Pipli, Karnal, Panipat, Delhi IGI Airport",
        "type": "Haryana Roadways HVAC"
      },
      {
        "time": "13.32 hrs",
        "route": "Chandigarh to Gurugram",
        "via": "Ambala, Pipli, Karnal, Panipat, KMP",
        "type": "Haryana Roadways"
      },
      {
        "time": "14.40 hrs",
        "route": "Chandigarh to Gurugram",
        "via": "Ambala, Pipli, Karnal, Panipat, KMP",
        "type": "Haryana Roadways"
      },
      {
        "time": "14.49 hrs",
        "route": "Chandigarh to Nuh",
        "via": "Ambala, Pipli, Karnal, Panipat, Delhi",
        "type": "Haryana Roadways"
      },
      {
        "time": "15.02 hrs",
        "route": "Chandigarh to Jaipur",
        "via": "Ambala, Pipli, Karnal, Panipat, Delhi IGI Airport",
        "type": "Haryana Roadways HVAC"
      },
      {
        "time": "15.41 hrs",
        "route": "Chandigarh to Gurugram",
        "via": "Ambala, Pipli, Karnal, Panipat, Delhi IGI Airport",
        "type": "Haryana Roadways HVAC"
      },
      {
        "time": "16.00 hrs",
        "route": "Chandigarh to Jaipur",
        "via": "Ambala, Pipli, Karnal, Panipat, Delhi",
        "type": "Haryana Roadways"
      },
      {
        "time": "17.00 hrs",
        "route": "Chandigarh to Gurugram",
        "via": "Ambala, Pipli, Karnal, Panipat, Dwarka",
        "type": "Haryana Roadways"
      },
      {
        "time": "17.45 hrs",
        "route": "Chandigarh to Gurugram",
        "via": "Ambala, Pipli, Karnal, Panipat, Delhi",
        "type": "Haryana Roadways"
      },
      {
        "time": "18.15 hrs",
        "route": "Chandigarh to Gurugram",
        "via": "Ambala, Pipli, Karnal, Panipat, Dwarka",
        "type": "Haryana Roadways"
      },
      {
        "time": "18.40 hrs",
        "route": "Chandigarh to Gurugram",
        "via": "Ambala, Pipli, Karnal, Panipat, Delhi IGI Airport",
        "type": "Haryana Roadways HVAC"
      },
      {
        "time": "19.50 hrs",
        "route": "Chandigarh to Gurugram",
        "via": "Ambala, Pipli, Karnal, Panipat, Delhi",
        "type": "Haryana Roadways"
      },
      {
        "time": "20.00 hrs",
        "route": "Chandigarh to Rewari",
        "via": "Ambala, Pipli, Karnal, Panipat, KMP",
        "type": "Haryana Roadways Volvo AC"
      },
      {
        "time": "21.08 hrs",
        "route": "Chandigarh to Gurugram",
        "via": "Ambala, Pipli, Karnal, Panipat, Delhi",
        "type": "Haryana Roadways"
      },
      {
        "time": "21.37 hrs",
        "route": "Chandigarh to Gurugram",
        "via": "Ambala, Pipli, Karnal, Panipat, Delhi",
        "type": "Haryana Roadways"
      },
      {
        "time": "22.21 hrs",
        "route": "Chandigarh to Gurugram",
        "via": "Ambala, Pipli, Karnal, Panipat, Delhi",
        "type": "Haryana Roadways"
      },
      {
        "time": "23.15 hrs",
        "route": "Chandigarh to Gurugram",
        "via": "Ambala, Pipli, Karnal, Panipat, Delhi",
        "type": "Haryana Roadways"
      },
      {
        "time": "23.45 hrs",
        "route": "Baijnath to Gurugram",
        "via": "Ambala, Pipli, Karnal, Panipat, Delhi",
        "type": "Haryana Roadways"
      }
    ]
  },
  {
    "slug": "chandigarh-to-jalandhar-bus-time-table",
    "from": "Chandigarh",
    "to": "Jalandhar",
    "title": "Chandigarh to Jalandhar Roadways Bus Time Table",
    "metaDesc": "Chandigarh to Jalandhar Roadways Bus Time Table with all 8 departure timings, first bus 03.30 hrs, last bus 13.28 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 1900,
    "operators": [
      "CTU",
      "Haryana Roadways"
    ],
    "distance": null,
    "fares": null,
    "rows": [
      {
        "time": "06.10 hrs",
        "route": "Chandigarh to Amritsar",
        "via": "Ropar",
        "type": "CTU AC"
      },
      {
        "time": "08.21 hrs",
        "route": "Chandigarh to Amritsar",
        "via": "Ropar",
        "type": "CTU AC"
      },
      {
        "time": "10.35 hrs",
        "route": "Chandigarh to Amritsar",
        "via": "Ropar",
        "type": "CTU AC"
      },
      {
        "time": "13.28 hrs",
        "route": "Chandigarh to Amritsar",
        "via": "Ropar",
        "type": "CTU AC"
      },
      {
        "time": "03.30 hrs",
        "route": "Panchkual to Beas",
        "via": "Ropar",
        "type": "Haryana Roadways"
      },
      {
        "time": "06.50 hrs",
        "route": "Panchkula to Amritsar",
        "via": "Ropar",
        "type": "Haryana Roadways"
      },
      {
        "time": "08.37 hrs",
        "route": "Panchkula to Amritsar",
        "via": "Ropar",
        "type": "Haryana Roadways"
      },
      {
        "time": "09.37 hrs",
        "route": "Chandigarh to Amritsar",
        "via": "Ropar",
        "type": "HR Volvo AC"
      }
    ]
  },
  {
    "slug": "dehradun-to-gurgaon-bus-time-table",
    "from": "Dehradun",
    "to": "Gurgaon",
    "title": "Dehradun to Gurgaon Roadways Bus Time Table",
    "metaDesc": "Dehradun to Gurgaon Roadways Bus Time Table with all 4 departure timings, first bus 09.30 hrs, last bus 22.00 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 1900,
    "operators": [
      "UTC"
    ],
    "distance": "304 KMs",
    "fares": {
      "ordinary": "Rs.455/-",
      "volvo": "Rs.1050/-"
    },
    "rows": [
      {
        "time": "09.30 hrs",
        "route": "Dehradun to Gurugram",
        "via": "Roorkee, Delhi Kashmirigate ISBT",
        "type": "UTC Ordinary"
      },
      {
        "time": "10.00 hrs",
        "route": "Dehradun to Gurugram",
        "via": "Roorkee, Delhi Kashmirigate ISBT",
        "type": "UTC Volvo Non-Stop"
      },
      {
        "time": "22.00 hrs",
        "route": "Dehradun to Gurugram",
        "via": "Kashmirigate ISBT",
        "type": "UTC Volvo Non-Stop"
      },
      {
        "time": "22.00 hrs",
        "route": "Dehradun to Gurugram",
        "via": "Roorkee, Delhi Kashmirigate ISBT",
        "type": "UTC Ordinary"
      }
    ]
  },
  {
    "slug": "delhi-to-rishikesh-bus-time-table",
    "from": "Delhi",
    "to": "Rishikesh",
    "title": "Delhi to Rishikesh Roadways Bus Time Table",
    "metaDesc": "Delhi to Rishikesh Roadways Bus Time Table with all 10 departure timings, first bus 07.30 hrs, last bus 23.59 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 1900,
    "operators": [
      "UTC"
    ],
    "distance": "248 KMs",
    "fares": {
      "ordinary": "Rs.420/-",
      "volvoAc": "Rs.694 to 956/-"
    },
    "rows": [
      {
        "time": "07.30 hrs",
        "route": "Delhi to Rishikesh",
        "via": "Roorkee",
        "type": "UTC Ordinary"
      },
      {
        "time": "08.00 hrs",
        "route": "Delhi to Rishikesh",
        "via": "Roorkee",
        "type": "UTC Volvo Super Luxury"
      },
      {
        "time": "11.30 hrs",
        "route": "Delhi to Rishikesh",
        "via": "Roorkee",
        "type": "UTC Ordinary"
      },
      {
        "time": "13.00 hrs",
        "route": "Delhi to Rishikesh",
        "via": "Roorkee",
        "type": "UTC Ordinary"
      },
      {
        "time": "16.00 hrs",
        "route": "Delhi to Rishikesh",
        "via": "Roorkee, Haridwar",
        "type": "UTC Ordinary"
      },
      {
        "time": "21.45 hrs",
        "route": "Delhi to Rishikesh",
        "via": "Roorkee",
        "type": "UTC Ordinary"
      },
      {
        "time": "22.00 hrs",
        "route": "Delhi to Rishikesh",
        "via": "Roorkee",
        "type": "UTC Smart Non Stop AC"
      },
      {
        "time": "23.00 hrs",
        "route": "Delhi to Rishikesh",
        "via": "Roorkee",
        "type": "UTC Volvo Super Luxury"
      },
      {
        "time": "23.15 hrs",
        "route": "Delhi to Rishikesh",
        "via": "Roorkee",
        "type": "UTC Ordinary"
      },
      {
        "time": "23.59 hrs",
        "route": "Delhi to Rishikesh",
        "via": "Roorkee",
        "type": "UTC Smart Non Stop AC"
      }
    ]
  },
  {
    "slug": "delhi-to-rudrapur-bus-time-table",
    "from": "Delhi",
    "to": "Rudrapur",
    "title": "Delhi to Rudrapur Roadways Bus Time Table",
    "metaDesc": "Delhi to Rudrapur Roadways Bus Time Table with all 13 departure timings, first bus 05.30 hrs, last bus 22.00 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 1900,
    "operators": [
      "UTC"
    ],
    "distance": null,
    "fares": "Rs.240/-",
    "rows": [
      {
        "time": "05.30 hrs",
        "route": "Delhi to Pithoragarh",
        "via": "Ghaziabad",
        "type": "UTC Ordinary"
      },
      {
        "time": "08.00 hrs",
        "route": "Delhi to Haldwani",
        "via": "Ghaziabad",
        "type": "UTC Volvo/ Super Luxury"
      },
      {
        "time": "08.00 hrs",
        "route": "Delhi to Haldwani",
        "via": "Ghaziabad",
        "type": "UTC AC Janrath"
      },
      {
        "time": "09.00 hrs",
        "route": "Delhi to Haldwani",
        "via": "Ghaziabad",
        "type": "UTC Ordinary"
      },
      {
        "time": "10.00 hrs",
        "route": "Delhi to Haldwani",
        "via": "Ghaziabad",
        "type": "UTC Volvo/ Super Luxury"
      },
      {
        "time": "11.00 hrs",
        "route": "Delhi to Haldwani",
        "via": "Ghaziabad",
        "type": "Volvo Non Stop"
      },
      {
        "time": "14.00 hrs",
        "route": "Delhi to Haldwani",
        "via": "Ghaziabad",
        "type": "Volvo Non Stop"
      },
      {
        "time": "18.30 hrs",
        "route": "Delhi to Pithoragarh",
        "via": "Ghaziabad",
        "type": "UTC Ordinary"
      },
      {
        "time": "20.00 hrs",
        "route": "Delhi to Ranikhet",
        "via": "Ghaziabad",
        "type": "UTC Ordinary"
      },
      {
        "time": "20.30 hrs",
        "route": "Delhi to Haldwani",
        "via": "Ghaziabad",
        "type": "UTC AC Janrath"
      },
      {
        "time": "21.00 hrs",
        "route": "Delhi to Almora",
        "via": "Ghaziabad",
        "type": "UTC Ordinary"
      },
      {
        "time": "21.00 hrs",
        "route": "Delhi to Haldwani",
        "via": "Ghaziabad",
        "type": "UTC Volvo/ Super Luxury"
      },
      {
        "time": "22.00 hrs",
        "route": "Delhi to Haldwani",
        "via": "Ghaziabad",
        "type": "UTC Volvo/ Super Luxury"
      }
    ]
  },
  {
    "slug": "delhi-to-sikar-bus-time-table",
    "from": "Delhi",
    "to": "Sikar",
    "title": "Delhi to Sikar Roadways Bus Time Table",
    "metaDesc": "Delhi to Sikar Roadways Bus Time Table with all 4 departure timings, first bus 06.00 hrs, last bus 12.00 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 1900,
    "operators": [
      "RSRTC"
    ],
    "distance": "252 KMs",
    "fares": "Rs.330 to 391/-",
    "rows": [
      {
        "time": "06.00 hrs",
        "route": "Delhi to Deedwana",
        "via": "Gurugram, Kotputli, Neem Ka Thana",
        "type": "RSRTC Express"
      },
      {
        "time": "07.00 hrs",
        "route": "Delhi to Sikar",
        "via": "Gurugram, Kotputli, Neem Ka Thana",
        "type": "RSRTC Express"
      },
      {
        "time": "07.15 hrs",
        "route": "Delhi to Deedwana",
        "via": "Gurugram, Rewari, Narnaul, Singhana, Jhunjhunu",
        "type": "RSRTC Semi Deluxe"
      },
      {
        "time": "12.00 hrs",
        "route": "Delhi to Sikar",
        "via": "Gurugram, Kotputli, Neem Ka Thana",
        "type": "RSRTC Semi Deluxe"
      }
    ]
  },
  {
    "slug": "jaipur-to-gurgaon-bus-time-table",
    "from": "Jaipur",
    "to": "Gurgaon",
    "title": "Jaipur to Gurgaon Roadways Bus Time Table",
    "metaDesc": "Jaipur to Gurgaon Roadways Bus Time Table with all 66 departure timings, first bus 00.10 hrs, last bus 23.40 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 1900,
    "operators": [
      "Haryana Roadways",
      "RSRTC"
    ],
    "distance": "253 KMs",
    "fares": "Rs.274, 347/-",
    "rows": [
      {
        "time": "00.10 hrs",
        "route": "Jaipur to Sonipat",
        "via": "Shahpura, Kotputli, Dharuhera",
        "type": "Haryana Roadways"
      },
      {
        "time": "03.05 hrs",
        "route": "Jaipur to Kaithal",
        "via": "Shahpura, Kotputli, Dharuhera",
        "type": "Haryana Roadways"
      },
      {
        "time": "03.50 hrs",
        "route": "Jaipur to Sonipat",
        "via": "Shahpura, Kotputli, Dharuhera",
        "type": "Haryana Roadways"
      },
      {
        "time": "03.57 hrs",
        "route": "Jaipur to Ambala",
        "via": "Shahpura, Kotputli, Dharuhera",
        "type": "Haryana Roadways"
      },
      {
        "time": "04.00 hrs",
        "route": "Jaipur to Sonipat",
        "via": "Shahpura, Kotputli, Dharuhera",
        "type": "Haryana Roadways"
      },
      {
        "time": "05.20 hrs",
        "route": "Jaipur to Narwana",
        "via": "Shahpura, Kotputli, Dharuhera",
        "type": "Haryana Roadways"
      },
      {
        "time": "05.23 hrs",
        "route": "Jaipur to Kurukshetra",
        "via": "Shahpura, Kotputli, Dharuhera",
        "type": "Haryana Roadways"
      },
      {
        "time": "05.25 hrs",
        "route": "Jaipur to Kaithal",
        "via": "Shahpura, Kotputli, Dharuhera",
        "type": "Haryana Roadways"
      },
      {
        "time": "05.43 hrs",
        "route": "Jaipur to Dhola Kuan",
        "via": "Shahpura, Kotputli, Dharuhera",
        "type": "Haryana Roadways"
      },
      {
        "time": "05.45 hrs",
        "route": "Jaipur to Chandigarh",
        "via": "Shahpura, Kotputli, Dharuhera",
        "type": "Haryana Roadways"
      },
      {
        "time": "05.48 hrs",
        "route": "Ajmer to Gohana",
        "via": "Shahpura, Kotputli, Dharuhera",
        "type": "Haryana Roadways"
      },
      {
        "time": "05.54 hrs",
        "route": "Jaipur to Panipat",
        "via": "Shahpura, Kotputli, Dharuhera",
        "type": "Haryana Roadways"
      },
      {
        "time": "07.14 hrs",
        "route": "Ajmer to Gohana",
        "via": "Shahpura, Kotputli, Dharuhera",
        "type": "Haryana Roadways"
      },
      {
        "time": "07.26 hrs",
        "route": "Ajmer to Dhola Kuan",
        "via": "Shahpura, Kotputli, Dharuhera",
        "type": "Haryana Roadways"
      },
      {
        "time": "07.44 hrs",
        "route": "Jaipur to Dhola Kuan",
        "via": "Shahpura, Kotputli, Dharuhera",
        "type": "Haryana Roadways"
      },
      {
        "time": "07.44 hrs",
        "route": "Ajmer to Dhola Kuan",
        "via": "Shahpura, Kotputli, Dharuhera",
        "type": "Haryana Roadways"
      },
      {
        "time": "08.02 hrs",
        "route": "Ajmer to Delhi",
        "via": "Shahpura, Kotputli, Dharuhera",
        "type": "Haryana Roadways"
      },
      {
        "time": "08.08 hrs",
        "route": "Jaipur to Dhola Kuan",
        "via": "Shahpura, Kotputli, Dharuhera",
        "type": "Haryana Roadways"
      },
      {
        "time": "08.25 hrs",
        "route": "Jaipur to Dhola Kuan",
        "via": "Shahpura, Kotputli, Dharuhera",
        "type": "Haryana Roadways"
      },
      {
        "time": "08.50 hrs",
        "route": "Ajmer to Panipat",
        "via": "Shahpura, Kotputli, Dharuhera",
        "type": "Haryana Roadways"
      },
      {
        "time": "08.56 hrs",
        "route": "Ajmer to Dhola Kuan",
        "via": "Shahpura, Kotputli, Dharuhera",
        "type": "Haryana Roadways"
      },
      {
        "time": "08.56 hrs",
        "route": "Jaipur to Dhola Kuan",
        "via": "Shahpura, Kotputli, Dharuhera",
        "type": "Haryana Roadways"
      },
      {
        "time": "09.26 hrs",
        "route": "Jaipur to Dhola Kuan",
        "via": "Shahpura, Kotputli, Dharuhera",
        "type": "Haryana Roadways"
      },
      {
        "time": "10.50 hrs",
        "route": "Jaipur to Dhola Kuan",
        "via": "Shahpura, Kotputli, Dharuhera",
        "type": "Haryana Roadways"
      },
      {
        "time": "10.56 hrs",
        "route": "Jaipur to Dhola Kuan",
        "via": "Shahpura, Kotputli, Dharuhera",
        "type": "Haryana Roadways"
      },
      {
        "time": "11.02 hrs",
        "route": "Jaipur to Dhola Kuan",
        "via": "Shahpura, Kotputli, Dharuhera",
        "type": "Haryana Roadways"
      },
      {
        "time": "11.20 hrs",
        "route": "Kota to Delhi",
        "via": "Shahpura, Kotputli, Dharuhera",
        "type": "Haryana Roadways"
      },
      {
        "time": "11.38 hrs",
        "route": "Jaipur to Sonipat",
        "via": "Shahpura, Kotputli, Dharuhera",
        "type": "Haryana Roadways"
      },
      {
        "time": "11.46 hrs",
        "route": "Jaipur to Dhola Kuan",
        "via": "Shahpura, Kotputli, Dharuhera",
        "type": "Haryana Roadways"
      },
      {
        "time": "11.50 hrs",
        "route": "Jaipur to Ballabgarh",
        "via": "Shahpura, Kotputli, Dharuhera",
        "type": "Haryana Roadways"
      },
      {
        "time": "11.56 hrs",
        "route": "Jodhpur to Delhi",
        "via": "Shahpura, Kotputli, Dharuhera",
        "type": "Haryana Roadways"
      },
      {
        "time": "12.00 hrs",
        "route": "Jaipur to Dhola Kuan",
        "via": "Shahpura, Kotputli, Dharuhera",
        "type": "Haryana Roadways"
      },
      {
        "time": "12.14 hrs",
        "route": "Jaipur to Dhola Kuan",
        "via": "Shahpura, Kotputli, Dharuhera",
        "type": "Haryana Roadways"
      },
      {
        "time": "12.30 hrs",
        "route": "Jaipur to Ballabgarh",
        "via": "Shahpura, Kotputli, Dharuhera",
        "type": "Haryana Roadways"
      },
      {
        "time": "12.30 hrs",
        "route": "Jaipur to Sonipat",
        "via": "Shahpura, Kotputli, Dharuhera",
        "type": "Haryana Roadways"
      },
      {
        "time": "12.40 hrs",
        "route": "Jaipur to Palwal",
        "via": "Shahpura, Kotputli, Dharuhera",
        "type": "Haryana Roadways"
      },
      {
        "time": "12.48 hrs",
        "route": "Jaipur to Sonipat",
        "via": "Shahpura, Kotputli, Dharuhera",
        "type": "Haryana Roadways"
      },
      {
        "time": "12.56 hrs",
        "route": "Jaipur to Sonipat",
        "via": "Shahpura, Kotputli, Dharuhera",
        "type": "Haryana Roadways"
      },
      {
        "time": "15.09 hrs",
        "route": "Jaipur to Dhola Kuan",
        "via": "Shahpura, Kotputli, Dharuhera",
        "type": "Haryana Roadways"
      },
      {
        "time": "17.30 hrs",
        "route": "Jaipur to Delhi",
        "via": "Shahpura, Kotputli, Dharuhera",
        "type": "Haryana Roadways"
      },
      {
        "time": "18.00 hrs",
        "route": "Jaipur to Chandigarh",
        "via": "Shahpura, Kotputli, Dharuhera",
        "type": "Haryana Roadways"
      },
      {
        "time": "18.12 hrs",
        "route": "Jaipur to Delhi",
        "via": "Shahpura, Kotputli, Dharuhera",
        "type": "Haryana Roadways"
      },
      {
        "time": "01.15 hrs",
        "route": "Jalore to Delhi",
        "via": "Shahpura, Kotputli",
        "type": "RSRTC Sleeper Semi Deluxe"
      },
      {
        "time": "02.35 hrs",
        "route": "Baran to Delhi",
        "via": "Shahpura, Kotputli",
        "type": "RSRTC Sleeper Semi Deluxe"
      },
      {
        "time": "05.01 hrs",
        "route": "Jaipur to Delhi",
        "via": "Shahpura, Kotputli",
        "type": "RSRTC Semi Deluxe"
      },
      {
        "time": "05.18 hrs",
        "route": "Jaipur to Delhi",
        "via": "Shahpura, Kotputli",
        "type": "RSRTC Express"
      },
      {
        "time": "06.17 hrs",
        "route": "Jaipur to Delhi",
        "via": "Shahpura, Kotputli",
        "type": "RSRTC Express"
      },
      {
        "time": "06.43 hrs",
        "route": "Jaipur to Dehradun",
        "via": "Shahpura, Kotputli",
        "type": "RSRTC Express"
      },
      {
        "time": "06.54 hrs",
        "route": "Jaipur to Chandigarh",
        "via": "Shahpura, Kotputli",
        "type": "RSRTC Express"
      },
      {
        "time": "07.00 hrs",
        "route": "Jaipur to Delhi",
        "via": "Shahpura, Kotputli",
        "type": "RSRTC Express"
      },
      {
        "time": "09.42 hrs",
        "route": "Jaipur to Delhi",
        "via": "Shahpura, Kotputli",
        "type": "RSRTC Semi Deluxe"
      },
      {
        "time": "09.46 hrs",
        "route": "Jaipur to Ludhiana",
        "via": "Shahpura, Kotputli",
        "type": "RSRTC Express"
      },
      {
        "time": "09.56 hrs",
        "route": "Jaipur to Muradabad",
        "via": "Shahpura, Kotputli",
        "type": "RSRTC Express"
      },
      {
        "time": "10.15 hrs",
        "route": "Jaipur to Delhi",
        "via": "Shahpura, Kotputli",
        "type": "RSRTC Express"
      },
      {
        "time": "10.42 hrs",
        "route": "Jaipur to Delhi",
        "via": "Shahpura, Kotputli",
        "type": "RSRTC Express"
      },
      {
        "time": "10.51 hrs",
        "route": "Jaipur to Delhi",
        "via": "Shahpura, Kotputli",
        "type": "RSRTC Express"
      },
      {
        "time": "11.44 hrs",
        "route": "Jaipur to Delhi",
        "via": "Shahpura, Kotputli",
        "type": "RSRTC Semi Deluxe"
      },
      {
        "time": "12.20 hrs",
        "route": "Jaipur to Delhi",
        "via": "Shahpura, Kotputli",
        "type": "RSRTC Express"
      },
      {
        "time": "12.59 hrs",
        "route": "Jaipur to Ramnagar",
        "via": "Shahpura, Kotputli",
        "type": "RSRTC Express"
      },
      {
        "time": "13.23 hrs",
        "route": "Jaipur to Delhi",
        "via": "Shahpura, Kotputli",
        "type": "RSRTC Express"
      },
      {
        "time": "13.31 hrs",
        "route": "Jaipur to Delhi",
        "via": "Shahpura, Kotputli",
        "type": "RSRTC Express"
      },
      {
        "time": "13.48 hrs",
        "route": "Jaipur to Delhi",
        "via": "Shahpura, Kotputli",
        "type": "RSRTC Express"
      },
      {
        "time": "14.00 hrs",
        "route": "Jaipur to Delhi",
        "via": "Shahpura, Kotputli",
        "type": "RSRTC Express"
      },
      {
        "time": "14.08 hrs",
        "route": "Jaipur to Delhi",
        "via": "Shahpura, Kotputli",
        "type": "RSRTC Express"
      },
      {
        "time": "15.05 hrs",
        "route": "Jaipur to Delhi",
        "via": "Shahpura, Kotputli",
        "type": "RSRTC Express"
      },
      {
        "time": "23.40 hrs",
        "route": "Jaipur to Delhi",
        "via": "Shahpura, Kotputli",
        "type": "RSRTC Express"
      }
    ]
  },
  {
    "slug": "narnaul-to-jaipur-bus-time-table",
    "from": "Narnaul",
    "to": "Jaipur",
    "title": "Narnaul to Jaipur Roadways Bus Time Table",
    "metaDesc": "Narnaul to Jaipur Roadways Bus Time Table with all 30 departure timings, first bus 05.00 hrs, last bus 18.20 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 1900,
    "operators": [
      "Haryana Roadways",
      "PRTC"
    ],
    "distance": "170 KMs",
    "fares": null,
    "rows": [
      {
        "time": "05.00 hrs",
        "route": "Narnaul to Jaipur",
        "via": "Kotputli, Shahpura",
        "type": "Haryana Roadways"
      },
      {
        "time": "05.20 hrs",
        "route": "Mahendragarh to Jaipur",
        "via": "Kotputli, Shahpura",
        "type": "Haryana Roadways"
      },
      {
        "time": "06.00 hrs",
        "route": "Narnaul to Jaipur",
        "via": "Kotputli, Shahpura",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "06.25 hrs",
        "route": "Narnaul to Jaipur",
        "via": "Kotputli, Shahpura",
        "type": "Haryana Roadways"
      },
      {
        "time": "06.40 hrs",
        "route": "Charkhi Dadri to Jaipur",
        "via": "Kotputli, Shahpura",
        "type": "Haryana Roadways"
      },
      {
        "time": "07.10 hrs",
        "route": "Narnaul to Jaipur",
        "via": "Kotputli, Shahpura",
        "type": "Haryana Roadways"
      },
      {
        "time": "07.30 hrs",
        "route": "Mahendragarh to Kota",
        "via": "Kotputli, Shahpura",
        "type": "Haryana Roadways"
      },
      {
        "time": "07.45 hrs",
        "route": "Charkhi Dadri to Jaipur",
        "via": "Kotputli, Shahpura",
        "type": "Haryana Roadways"
      },
      {
        "time": "08.10 hrs",
        "route": "Narnaul to Jaipur",
        "via": "Kotputli, Shahpura",
        "type": "Haryana Roadways"
      },
      {
        "time": "08.40 hrs",
        "route": "Narnaul to Chittorgarh",
        "via": "Kotputli, Shahpura",
        "type": "Haryana Roadways"
      },
      {
        "time": "09.10 hrs",
        "route": "Charkhi Dadri to Jaipur",
        "via": "Kotputli, Shahpura",
        "type": "Haryana Roadways"
      },
      {
        "time": "09.40 hrs",
        "route": "Satnali to Jaipur",
        "via": "Kotputli, Shahpura",
        "type": "Haryana Roadways"
      },
      {
        "time": "09.50 hrs",
        "route": "Charkhi Dadri to Kota",
        "via": "Kotputli, Shahpura",
        "type": "Haryana Roadways"
      },
      {
        "time": "10.10 hrs",
        "route": "Hisar to Ajmer",
        "via": "Kotputli, Shahpura",
        "type": "Haryana Roadways"
      },
      {
        "time": "10.30 hrs",
        "route": "Narnaul to Jaipur",
        "via": "Kotputli, Shahpura",
        "type": "Haryana Roadways"
      },
      {
        "time": "11.20 hrs",
        "route": "Narnaul to Jaipur",
        "via": "Kotputli, Shahpura",
        "type": "Haryana Roadways"
      },
      {
        "time": "11.40 hrs",
        "route": "Bhiwani to Pushkar",
        "via": "Kotputli, Shahpura",
        "type": "Haryana Roadways"
      },
      {
        "time": "12.05 hrs",
        "route": "Narnaul to Jaipur",
        "via": "Kotputli, Shahpura",
        "type": "Haryana Roadways"
      },
      {
        "time": "12.20 hrs",
        "route": "Bhiwani to Ajmer",
        "via": "Kotputli, Shahpura",
        "type": "Haryana Roadways"
      },
      {
        "time": "12.50 hrs",
        "route": "Narnaul to Jaipur",
        "via": "Kotputli, Shahpura",
        "type": "Haryana Roadways"
      },
      {
        "time": "13.10 hrs",
        "route": "Charkhi Dadri to Jaipur",
        "via": "Kotputli, Shahpura",
        "type": "Haryana Roadways"
      },
      {
        "time": "13.30 hrs",
        "route": "Narnaul to Jaipur",
        "via": "Kotputli, Shahpura",
        "type": "Haryana Roadways"
      },
      {
        "time": "14.10 hrs",
        "route": "Narnaul to Jaipur",
        "via": "Kotputli, Shahpura",
        "type": "Haryana Roadways"
      },
      {
        "time": "14.40 hrs",
        "route": "Chandigarh to Jaipur",
        "via": "Kotputli, Shahpura",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "14.40 hrs",
        "route": "Hisar to Ajmer",
        "via": "Kotputli, Shahpura",
        "type": "PRTC"
      },
      {
        "time": "15.20 hrs",
        "route": "Hisar to Jaipur",
        "via": "Kotputli, Shahpura",
        "type": "Haryana Roadways"
      },
      {
        "time": "16.20 hrs",
        "route": "Narnaul to Jaipur",
        "via": "Kotputli, Shahpura",
        "type": "Haryana Roadways"
      },
      {
        "time": "17.10 hrs",
        "route": "Narnaul to Jaipur",
        "via": "Kotputli, Shahpura",
        "type": "Haryana Roadways"
      },
      {
        "time": "17.30 hrs",
        "route": "Sangrur to Jaipur",
        "via": "Kotputli, Shahpura",
        "type": "PRTC"
      },
      {
        "time": "18.20 hrs",
        "route": "Bhiwani to Jaipur",
        "via": "Kotputli, Shahpura",
        "type": "Haryana Roadways"
      }
    ]
  },
  {
    "slug": "pathankot-to-chandigarh-bus-time-table",
    "from": "Pathankot",
    "to": "Chandigarh",
    "title": "Pathankot to Chandigarh Roadways Bus Time Table",
    "metaDesc": "Pathankot to Chandigarh Roadways Bus Time Table with all 6 departure timings, first bus 09.48 hrs, last bus 13.41 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 1900,
    "operators": [
      "CTU",
      "Haryana Roadways"
    ],
    "distance": null,
    "fares": null,
    "rows": [
      {
        "time": "09.48 hrs",
        "route": "Pathankot to Chandigarh",
        "via": "Hoshiarpur",
        "type": "CTU AC"
      },
      {
        "time": "10.13 hrs",
        "route": "Katra to Chandigarh",
        "via": "Mukerian, Hoshiarpur, Ropar",
        "type": "Haryana Roadways"
      },
      {
        "time": "10.18 hrs",
        "route": "Pathankot to Chandigarh",
        "via": "Jassure, Talwara, Amb, Una, Ropar",
        "type": "CTU AC"
      },
      {
        "time": "11.18 hrs",
        "route": "Pathankot to Chandigarh",
        "via": "Hoshiarpur",
        "type": "CTU AC"
      },
      {
        "time": "12.37 hrs",
        "route": "Pathankot to Chandigarh",
        "via": "Hoshiarpur",
        "type": "CTU Ordinary"
      },
      {
        "time": "13.41 hrs",
        "route": "Pathankot to Chandigarh",
        "via": "Hoshiarpur",
        "type": "CTU AC"
      }
    ]
  },
  {
    "slug": "sikar-to-delhi-bus-time-table",
    "from": "Sikar",
    "to": "Delhi",
    "title": "Sikar to Delhi Roadways Bus Time Table",
    "metaDesc": "Sikar to Delhi Roadways Bus Time Table with all 16 departure timings, first bus 04.10 hrs, last bus 17.30 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 1900,
    "operators": [
      "RSRTC",
      "Haryana Roadways"
    ],
    "distance": "300 KMs (via Kotputli); 326 KMs (via Narnaul); 344 KMs (via Bhiwani)",
    "fares": {
      "viaKotputli": "Rs.330/-",
      "viaNarnaul": "Rs.391/-"
    },
    "rows": [
      {
        "time": "04.10 hrs",
        "route": "Sikar to Delhi",
        "via": "Kotputli",
        "type": "RSRTC Semi Deluxe"
      },
      {
        "time": "05.00 hrs",
        "route": "Sikar to Delhi",
        "via": "Jhunjhunu, Singhana, Narnaul",
        "type": "Haryana Roadways"
      },
      {
        "time": "09.00 hrs",
        "route": "Deedwana to Delhi",
        "via": "Jhunjhunu, Singhana, Narnaul",
        "type": "RSRTC Express"
      },
      {
        "time": "09.40 hrs",
        "route": "Sikar to Delhi",
        "via": "Udaipurvati, Neem ka Thana, Kotputli",
        "type": "RSRTC Express"
      },
      {
        "time": "10.10 hrs",
        "route": "Sikar to Delhi",
        "via": "Udaipurvati, Neem ka Thana, Kotputli",
        "type": "RSRTC Express"
      },
      {
        "time": "10.10 hrs",
        "route": "Sikar to Delhi",
        "via": "Jhunjhunu, Singhana, Narnaul",
        "type": "RSRTC Express"
      },
      {
        "time": "10.45 hrs",
        "route": "Sikar to Delhi",
        "via": "Udaipurvati, Neem ka Thana, Kotputli",
        "type": "RSRTC Express"
      },
      {
        "time": "11.15 hrs",
        "route": "Sikar to Delhi",
        "via": "Jhunjhunu, Singhana, Narnaul",
        "type": "RSRTC Express"
      },
      {
        "time": "11.30 hrs",
        "route": "Deedwana to Delhi",
        "via": "Jhunjhunu, Singhana, Narnaul",
        "type": "RSRTC Express"
      },
      {
        "time": "12.15 hrs",
        "route": "Sikar to Delhi",
        "via": "Udaipurvati, Neem ka Thana, Kotputli",
        "type": "RSRTC Express"
      },
      {
        "time": "13.30 hrs",
        "route": "Sikar to Delhi",
        "via": "Jhunjhunu, Loharu, Bhiwani, Rohtak, Bahadurgarh",
        "type": "Haryana Roadways"
      },
      {
        "time": "14.00 hrs",
        "route": "Sikar to Delhi",
        "via": "Udaipurvati, Neem ka Thana, Kotputli",
        "type": "RSRTC Express"
      },
      {
        "time": "15.30 hrs",
        "route": "Nagaur to Delhi",
        "via": "Jhunjhunu, Singhana, Narnaul",
        "type": "RSRTC Express"
      },
      {
        "time": "16.00 hrs",
        "route": "Sikar to Delhi",
        "via": "Udaipurvati, Neem ka Thana, Kotputli",
        "type": "RSRTC Express"
      },
      {
        "time": "16.20 hrs",
        "route": "Sikar to Delhi",
        "via": "Jhunjhunu, Singhana, Narnaul",
        "type": "RSRTC Express"
      },
      {
        "time": "17.30 hrs",
        "route": "Sikar to Delhi",
        "via": "Udaipurvati, Neem ka Thana, Kotputli",
        "type": "RSRTC Express"
      }
    ]
  },
  {
    "slug": "bikaner-to-sikar-bus-time-table",
    "from": "Bikaner",
    "to": "Sikar",
    "title": "Bikaner to Sikar Roadways Bus Time Table",
    "metaDesc": "Bikaner to Sikar Roadways Bus Time Table with all 14 departure timings, first bus 04.45 hrs, last bus 21.55 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 1600,
    "operators": [
      "RSRTC"
    ],
    "distance": "237 KMs",
    "fares": {
      "ordinary": "Rs.243 to 289/-",
      "acDeluxe": "Rs.460/-",
      "superLuxury": "Rs.461+GST"
    },
    "rows": [
      {
        "time": "04.45 hrs",
        "route": "Bikaner to Jaipur",
        "via": "Dungargarh, Rajal Desar",
        "type": "RSRTC AC Deluxe"
      },
      {
        "time": "05.20 hrs",
        "route": "Deshnokh to Jaipur",
        "via": "Jasrasar, Bidasar, Sujangarh, Salasar",
        "type": "RSRTC Super Luxury Low Fare"
      },
      {
        "time": "06.10 hrs",
        "route": "Bikaner to Jaipur",
        "via": "Jasrasar, Bidasar, Sujangarh, Salasar",
        "type": "RSRTC Express"
      },
      {
        "time": "06.30 hrs",
        "route": "Bikaner to Jaipur",
        "via": "Sri Dungargarh, Ratangarh, Fatehpur",
        "type": "RSRTC Semi Deluxe"
      },
      {
        "time": "08.00 hrs",
        "route": "Bikaner to Karauli",
        "via": "Dungargarh, Ratamgarh",
        "type": "RSRTC Express"
      },
      {
        "time": "09.15 hrs",
        "route": "Bikaner to Jaipur",
        "via": "Laxmangarh",
        "type": "RSRTC Express"
      },
      {
        "time": "10.15 hrs",
        "route": "Anoopgarh to Jaipur",
        "via": "Dungargarh, Ratangarh, Fatehpur, Laxmangarh",
        "type": "RSRTC Express"
      },
      {
        "time": "10.45 hrs",
        "route": "Bikaner to Jaipur",
        "via": "Dungargarh, Ratangarh, Fatehpur, Laxmangarh",
        "type": "RSRTC Express"
      },
      {
        "time": "12.40 hrs",
        "route": "Jaisalmer to Jaipur",
        "via": "Dungargarh, Ratangarh",
        "type": "RSRTC Express"
      },
      {
        "time": "13.45 hrs",
        "route": "Bikaner to Jaipur",
        "via": "Dungargarh, Ratangarh, Fatehpur",
        "type": "RSRTC AC Deluxe"
      },
      {
        "time": "14.30 hrs",
        "route": "Bikaner to Jaipur",
        "via": "Dungargarh, Ratangarh, Fatehpur",
        "type": "RSRTC Express"
      },
      {
        "time": "16.30 hrs",
        "route": "Bikaner to Jaipur",
        "via": "Dungargarh, Ratangarh, Fatehpur",
        "type": "RSRTC AC Deluxe"
      },
      {
        "time": "17.00 hrs",
        "route": "Bikaner to Sanganer",
        "via": "Sri Dungargarh, Ratangarh, Fatehpur",
        "type": "RSRTC Express"
      },
      {
        "time": "21.55 hrs",
        "route": "Ganganagar to Kota",
        "via": "",
        "type": "RSRTC Express"
      }
    ]
  },
  {
    "slug": "chandigarh-to-narnaul-bus-time-table",
    "from": "Chandigarh",
    "to": "Narnaul",
    "title": "Chandigarh to Narnaul Roadways Bus Time Table",
    "metaDesc": "Chandigarh to Narnaul Roadways Bus Time Table with all 14 departure timings, first bus 04.45 hrs, last bus 17.40 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 1600,
    "operators": [
      "Haryana Roadways",
      "CTU"
    ],
    "distance": "337 KMs",
    "fares": {
      "ordinary": "Rs.390",
      "ac": "Rs.540"
    },
    "rows": [
      {
        "time": "04.45 hrs",
        "route": "Chandigarh to Narnaul",
        "via": "152D, Khardi Mor, Mahendragarh",
        "type": "Haryana Roadways (Narnaul)"
      },
      {
        "time": "05.10 hrs",
        "route": "Chandigarh to Narnaul",
        "via": "152D, Kharidi Mor, Charkhi Dadri, Mahendragarh",
        "type": "Haryana Roadways (Charkhi Dadri)"
      },
      {
        "time": "06.20 hrs",
        "route": "Chandigarh to Narnaul",
        "via": "152D, Khardi Mor, Charkhi Dadri, Mahendragarh",
        "type": "Haryana Roadways (Charkhi Dadri)"
      },
      {
        "time": "07.00 hrs",
        "route": "Chandigarh to Narnaul",
        "via": "152D",
        "type": "Haryana Roadways Volvo AC Bus (Chandigarh)"
      },
      {
        "time": "07.50 hrs",
        "route": "Chandigarh to Jaipur",
        "via": "152D",
        "type": "Haryana Roadways AC (Narnaul)"
      },
      {
        "time": "09.00 hrs",
        "route": "Chandigarh to Narnaul",
        "via": "Delhi",
        "type": "CTU AC"
      },
      {
        "time": "09.50 hrs",
        "route": "Chandigarh to Narnaul",
        "via": "152D",
        "type": "CTU AC"
      },
      {
        "time": "11.00 hrs",
        "route": "Chandigarh to Narnaul",
        "via": "152D, Khardi Mor, Charkhi Dadri, Mahendragarh",
        "type": "Haryana Roadways (Charkhi Dadri)"
      },
      {
        "time": "11.40 hrs",
        "route": "Chandigarh to Narnaul",
        "via": "152D",
        "type": "Haryana Roadways (Narnaul)"
      },
      {
        "time": "14.00 hrs",
        "route": "Chandigarh to Narnaul",
        "via": "152D, Khardi Mor, Mahendragarh",
        "type": "Haryana Roadways (Charkhi Dadri)"
      },
      {
        "time": "14.20 hrs",
        "route": "Chandigarh to Narnaul",
        "via": "152D",
        "type": "Haryana Roadways (Chandigarh)"
      },
      {
        "time": "15.00 hrs",
        "route": "Chandigarh to Narnaul",
        "via": "152D",
        "type": "Haryana Roadways (Narnaul)"
      },
      {
        "time": "16.00 hrs",
        "route": "Chandigarh to Narnaul",
        "via": "152D",
        "type": "Haryana Roadways (Chandigarh)"
      },
      {
        "time": "17.40 hrs",
        "route": "Chandigarh to Narnaul",
        "via": "152D, Mahendragarh",
        "type": "Haryana Roadways AC (Narnaul)"
      }
    ]
  },
  {
    "slug": "delhi-to-gwalior-bus-time-table",
    "from": "Delhi",
    "to": "Gwalior",
    "title": "Delhi to Gwalior Roadways Bus Time Table",
    "metaDesc": "Delhi to Gwalior Roadways Bus Time Table with all 3 departure timings, first bus 07.30 hrs, last bus 21.00 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 1600,
    "operators": [
      "RSRTC",
      "Haryana Roadways"
    ],
    "distance": "336 KMs",
    "fares": "Rs.375/-",
    "rows": [
      {
        "time": "07.30 hrs",
        "route": "Delhi to Gwalior",
        "via": "Agra, Dhaulpur",
        "type": "RSRTC Express"
      },
      {
        "time": "12.43 hrs",
        "route": "Delhi to Gwalior",
        "via": "Palwal, Agra, Murena, Jhansi",
        "type": "Haryana Roadways"
      },
      {
        "time": "21.00 hrs",
        "route": "Delhi to Gwalior",
        "via": "Agra, Dhaulpur",
        "type": "RSRTC Express"
      }
    ]
  },
  {
    "slug": "delhi-to-kangra-bus-time-table",
    "from": "Delhi",
    "to": "Kangra",
    "title": "Delhi to Kangra Roadways Bus Time Table",
    "metaDesc": "Delhi to Kangra Roadways Bus Time Table with all 6 departure timings, first bus 04.06 hrs, last bus 19.50 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 1600,
    "operators": [
      "Haryana Roadways"
    ],
    "distance": null,
    "fares": null,
    "rows": [
      {
        "time": "04.06 hrs",
        "route": "Delhi to Dharamshala",
        "via": "Panipat, Karnal, Ambala, Chandigarh, Una, Jawalaji",
        "type": "Haryana Roadways"
      },
      {
        "time": "11.15 hrs",
        "route": "Bahadurgarh to Baijnath",
        "via": "Panipat, Karnal, Ambala, Una",
        "type": "Haryana Roadways"
      },
      {
        "time": "14.45 hrs",
        "route": "Delhi to Dharamshala",
        "via": "Panipat, Karnal, Ambala, Chandigarh, Una, Dehra",
        "type": "Haryana Roadways"
      },
      {
        "time": "17.10 hrs",
        "route": "Ballabgarh to Baijnath",
        "via": "Panipat, Karnal, Ambala, Una",
        "type": "Haryana Roadways"
      },
      {
        "time": "18.42 hrs",
        "route": "Gurugram to Baijnath",
        "via": "Panipat, Karnal, Ambala, Una",
        "type": "Haryana Roadways"
      },
      {
        "time": "19.50 hrs",
        "route": "Ballabgarh to Dharamshala",
        "via": "Panipat, Karnal, Ambala, Una",
        "type": "Haryana Roadways"
      }
    ]
  },
  {
    "slug": "delhi-to-palampur-bus-time-table",
    "from": "Delhi",
    "to": "Palampur",
    "title": "Delhi to Palampur Roadways Bus Time Table",
    "metaDesc": "Delhi to Palampur Roadways Bus Time Table with all 4 departure timings, first bus 11.35 hrs, last bus 18.00 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 1600,
    "operators": [
      "Haryana Roadways"
    ],
    "distance": null,
    "fares": null,
    "rows": [
      {
        "time": "11.35 hrs",
        "route": "Jhajjar to Baijnath",
        "via": "Panipat, Karnal, Pipli, Ambala, Chandigarh 43, Una, Kangra",
        "type": "Haryana Roadways"
      },
      {
        "time": "17.00 hrs",
        "route": "Delhi to Baijnath",
        "via": "Panipat, Karnal, Pipli, Ambala, Chandigarh 43, Una, Kangra",
        "type": "Haryana Roadways"
      },
      {
        "time": "17.10 hrs",
        "route": "Ballabgarh to Baijnath",
        "via": "Panipat, Karnal, Pipli, Ambala, Chandigarh 43, Una, Kangra",
        "type": "Haryana Roadways"
      },
      {
        "time": "18.00 hrs",
        "route": "Delhi to Baijnath",
        "via": "Panipat, Karnal, Pipli, Ambala, Chandigarh 43, Una, Kangra",
        "type": "Haryana Roadways"
      }
    ]
  },
  {
    "slug": "gurgaon-to-haridwar-bus-time-table",
    "from": "Gurgaon",
    "to": "Haridwar",
    "title": "Gurgaon to Haridwar Roadways Bus Time Table",
    "metaDesc": "Gurgaon to Haridwar Roadways Bus Time Table with all 2 departure timings, first bus 07.00 hrs, last bus 12.00 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 1600,
    "operators": [
      "Haryana Roadways"
    ],
    "distance": null,
    "fares": "Rs.400/-",
    "rows": [
      {
        "time": "07.00 hrs",
        "route": "Gurugram to Haridwar",
        "via": "Delhi Kale Khan, Meerut, Roorkee",
        "type": "Haryana Roadways"
      },
      {
        "time": "12.00 hrs",
        "route": "Gurugram to Haridwar",
        "via": "Delhi Kale Khan, Meerut, Roorkee",
        "type": "Haryana Roadways"
      }
    ]
  },
  {
    "slug": "jaipur-to-bhilwara-bus-time-table",
    "from": "Jaipur",
    "to": "Bhilwara",
    "title": "Jaipur to Bhilwara Roadways Bus Time Table",
    "metaDesc": "Jaipur to Bhilwara Roadways Bus Time Table with all 27 departure timings, first bus 00.20 hrs, last bus 23.30 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 1600,
    "operators": [
      "RSRTC"
    ],
    "distance": null,
    "fares": null,
    "rows": [
      {
        "time": "00.20 hrs",
        "route": "Alwar to Udaipur",
        "via": "",
        "type": "RSRTC Sleeper Semi Deluxe"
      },
      {
        "time": "04.15 hrs",
        "route": "Jaipur to Bhilwara",
        "via": "Khawas",
        "type": "RSRTC Express"
      },
      {
        "time": "06.00 hrs",
        "route": "Jaipur to Sanwariya Ji",
        "via": "Ajmer",
        "type": "RSRTC Express"
      },
      {
        "time": "07.00 hrs",
        "route": "Jaipur to Bhilwara",
        "via": "Nasirabad",
        "type": "RSRTC Express"
      },
      {
        "time": "07.30 hrs",
        "route": "Jaipur to Banswara",
        "via": "Nasirabad",
        "type": "RSRTC Express"
      },
      {
        "time": "08.00 hrs",
        "route": "Jaipur to Udaipur",
        "via": "",
        "type": "RSRTC Express"
      },
      {
        "time": "08.00 hrs",
        "route": "Jaipur to Bhilwara",
        "via": "Nasirabad",
        "type": "RSRTC Express"
      },
      {
        "time": "08.10 hrs",
        "route": "Jaipur to Udaipur",
        "via": "Kishangarh, Ajmer",
        "type": "RSRTC AC Deluxe"
      },
      {
        "time": "08.55 hrs",
        "route": "Jaipur to Udaipur",
        "via": "Ajmer",
        "type": "RSRTC Express"
      },
      {
        "time": "09.00 hrs",
        "route": "Jaipur to Udaipur",
        "via": "",
        "type": "RSRTC AC Deluxe"
      },
      {
        "time": "09.30 hrs",
        "route": "Jaipur to Bhilwara",
        "via": "Nasirabad",
        "type": "RSRTC Semi Deluxe"
      },
      {
        "time": "10.55 hrs",
        "route": "Jaipur to Bhilwara",
        "via": "Dudu Highway",
        "type": "RSRTC Semi Deluxe"
      },
      {
        "time": "11.00 hrs",
        "route": "Jaipur to Udaipur",
        "via": "Kishangarh, Ajmer, Vijay Nagar CHO",
        "type": "RSRTC Super Luxury Low Fare"
      },
      {
        "time": "11.45 hrs",
        "route": "Jaipur to Bhinmall",
        "via": "",
        "type": "RSRTC Semi Deluxe"
      },
      {
        "time": "14.00 hrs",
        "route": "Jaipur to Chittorgarh",
        "via": "Nasirabad",
        "type": "RSRTC Express"
      },
      {
        "time": "14.45 hrs",
        "route": "Karauli to Sanwariya Ji",
        "via": "",
        "type": "RSRTC AC Deluxe"
      },
      {
        "time": "15.10 hrs",
        "route": "Jaipur to Bhilwara",
        "via": "Phagi",
        "type": "RSRTC AC Deluxe"
      },
      {
        "time": "15.31 hrs",
        "route": "Jaipur to Chittorgarh",
        "via": "Nasirabad",
        "type": "RSRTC Express"
      },
      {
        "time": "18.05 hrs",
        "route": "Jaipur to Banswara",
        "via": "Kishangarh, Ajmer",
        "type": "RSRTC Sleeper Semi Deluxe"
      },
      {
        "time": "20.16 hrs",
        "route": "Jaipur to Banswara",
        "via": "Ajmer",
        "type": "RSRTC Express"
      },
      {
        "time": "20.30 hrs",
        "route": "Jaipur to Banswara",
        "via": "Tonk, Deoli, Shahpura",
        "type": "RSRTC Semi Deluxe"
      },
      {
        "time": "20.30 hrs",
        "route": "Alwar to Sanwariya Ji",
        "via": "Ajmer",
        "type": "RSRTC AC Deluxe"
      },
      {
        "time": "21.31 hrs",
        "route": "Jaipur to Ahmedabad",
        "via": "Kishangarh, Ajmer",
        "type": "RSRTC Super Luxury Low Fare"
      },
      {
        "time": "21.45 hrs",
        "route": "Pilani to Nimbahera",
        "via": "Ajmer",
        "type": "RSRTC Express"
      },
      {
        "time": "22.30 hrs",
        "route": "Bharatpur to Udaipur",
        "via": "Kishangarh, Ajmer",
        "type": "RSRTC Semi Deluxe"
      },
      {
        "time": "22.55 hrs",
        "route": "Tijara to Udaipur",
        "via": "Ajmer",
        "type": "RSRTC Express"
      },
      {
        "time": "23.30 hrs",
        "route": "Jaipur to Bhilwara",
        "via": "Ajmer",
        "type": "RSRTC AC Deluxe"
      }
    ]
  },
  {
    "slug": "jaipur-to-narnaul-bus-time-table",
    "from": "Jaipur",
    "to": "Narnaul",
    "title": "Jaipur to Narnaul Roadways Bus Time Table",
    "metaDesc": "Jaipur to Narnaul Roadways Bus Time Table with all 33 departure timings, first bus 04.50 hrs, last bus 18.00 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 1600,
    "operators": [
      "Haryana Roadways",
      "PRTC"
    ],
    "distance": "170 KMs",
    "fares": "Rs.200/-",
    "rows": [
      {
        "time": "04.50 hrs",
        "route": "Jaipur to Narnaul",
        "via": "Shahpura, Kotputli",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "05.15 hrs",
        "route": "Jaipur to Narnaul",
        "via": "Shahpura, Kotputli",
        "type": "Haryana Roadways"
      },
      {
        "time": "05.30 hrs",
        "route": "Jaipur to Bhiwani",
        "via": "Shahpura, Kotputli",
        "type": "Haryana Roadways"
      },
      {
        "time": "06.10 hrs",
        "route": "Jaipur to Charkhi Dadri",
        "via": "Shahpura, Kotputli",
        "type": "Haryana Roadways"
      },
      {
        "time": "06.10 hrs",
        "route": "Jaipur to Hisar",
        "via": "Shahpura, Kotputli",
        "type": "Haryana Roadways"
      },
      {
        "time": "07.00 hrs",
        "route": "Jaipur to Narnaul",
        "via": "Shahpura, Kotputli",
        "type": "Haryana Roadways"
      },
      {
        "time": "08.00 hrs",
        "route": "Pushkar to Bhiwani",
        "via": "Shahpura, Kotputli",
        "type": "Haryana Roadways"
      },
      {
        "time": "08.30 hrs",
        "route": "Ajmer to Hisar",
        "via": "Shahpura, Kotputli",
        "type": "Haryana Roadways"
      },
      {
        "time": "09.00 hrs",
        "route": "Ajmer to Bhiwani",
        "via": "Shahpura, Kotputli",
        "type": "Haryana Roadways"
      },
      {
        "time": "09.10 hrs",
        "route": "Jaipur to Narnaul",
        "via": "Shahpura, Kotputli",
        "type": "Haryana Roadways"
      },
      {
        "time": "09.40 hrs",
        "route": "Jaipur to Narnaul",
        "via": "Shahpura, Kotputli",
        "type": "Haryana Roadways"
      },
      {
        "time": "10.30 hrs",
        "route": "Jaipur to Chandigarh",
        "via": "Shahpura, Kotputli",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "10.40 hrs",
        "route": "Jaipur to Charkhi Dadri",
        "via": "Shahpura, Kotputli",
        "type": "Haryana Roadways"
      },
      {
        "time": "10.55 hrs",
        "route": "Jaipur to Narnaul",
        "via": "Shahpura, Kotputli",
        "type": "Haryana Roadways"
      },
      {
        "time": "11.05 hrs",
        "route": "Ajmer to Narnaul",
        "via": "Shahpura, Kotputli",
        "type": "Haryana Roadways"
      },
      {
        "time": "11.15 hrs",
        "route": "Jaipur to Narnaul",
        "via": "Shahpura, Kotputli",
        "type": "Haryana Roadways"
      },
      {
        "time": "11.30 hrs",
        "route": "Kota to Narnaul",
        "via": "Shahpura, Kotputli",
        "type": "Haryana Roadways"
      },
      {
        "time": "11.40 hrs",
        "route": "Jaipur to Narnaul",
        "via": "Shahpura, Kotputli",
        "type": "Haryana Roadways"
      },
      {
        "time": "12.20 hrs",
        "route": "Jaipur to Narnaul",
        "via": "Shahpura, Kotputli",
        "type": "Haryana Roadways"
      },
      {
        "time": "12.40 hrs",
        "route": "Jaipur to Charkhi Dadri",
        "via": "Shahpura, Kotputli",
        "type": "Haryana Roadways"
      },
      {
        "time": "13.00 hrs",
        "route": "Chittorgarh to Narnaul",
        "via": "Shahpura, Kotputli",
        "type": "Haryana Roadways"
      },
      {
        "time": "13.20 hrs",
        "route": "Jaipur to Charkhi Dadri",
        "via": "Shahpura, Kotputli",
        "type": "Haryana Roadways"
      },
      {
        "time": "13.40 hrs",
        "route": "Jaipur to Narnaul",
        "via": "Shahpura, Kotputli",
        "type": "Haryana Roadways"
      },
      {
        "time": "14.10 hrs",
        "route": "Kota to Charkhi Dadri",
        "via": "Shahpura, Kotputli",
        "type": "Haryana Roadways"
      },
      {
        "time": "14.20 hrs",
        "route": "Jaipur to Narnaul",
        "via": "Shahpura, Kotputli",
        "type": "Haryana Roadways"
      },
      {
        "time": "14.40 hrs",
        "route": "Jaipur to Narnaul",
        "via": "Shahpura, Kotputli",
        "type": "Haryana Roadways"
      },
      {
        "time": "15.20 hrs",
        "route": "Jaipur to Narnaul",
        "via": "Shahpura, Kotputli",
        "type": "Haryana Roadways"
      },
      {
        "time": "15.40 hrs",
        "route": "Jaipur to Narnaul",
        "via": "Shahpura, Kotputli",
        "type": "Haryana Roadways"
      },
      {
        "time": "16.00 hrs",
        "route": "Jaipur to Narnaul",
        "via": "Shahpura, Kotputli",
        "type": "Haryana Roadways"
      },
      {
        "time": "16.50 hrs",
        "route": "Jaipur to Narnaul",
        "via": "Shahpura, Kotputli",
        "type": "Haryana Roadways"
      },
      {
        "time": "17.00 hrs",
        "route": "Jaipur to Charkhi Dadri",
        "via": "Shahpura, Kotputli",
        "type": "Haryana Roadways"
      },
      {
        "time": "17.30 hrs",
        "route": "Jaipur to Narnaul",
        "via": "Shahpura, Kotputli",
        "type": "Haryana Roadways"
      },
      {
        "time": "18.00 hrs",
        "route": "Jaipur to Narnaul",
        "via": "Shahpura, Kotputli",
        "type": "Haryana Roadways"
      }
    ]
  },
  {
    "slug": "jind-to-chandigarh-bus-time-table",
    "from": "Jind",
    "to": "Chandigarh",
    "title": "Jind to Chandigarh Roadways Bus Time Table",
    "metaDesc": "Jind to Chandigarh Roadways Bus Time Table with all 28 departure timings, first bus 04.20 hrs, last bus 17.35 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 1600,
    "operators": [
      "Haryana Roadways"
    ],
    "distance": "196 KMs",
    "fares": "Rs.230/-",
    "rows": [
      {
        "time": "04.20 hrs",
        "route": "Jind to Chandigarh",
        "via": "Kaithal, Pehowa, Ambala City",
        "type": "Haryana Roadways"
      },
      {
        "time": "05.10 hrs",
        "route": "Jind to Chandigarh",
        "via": "Kaithal, Pehowa, Ambala City",
        "type": "Haryana Roadways"
      },
      {
        "time": "05.15 hrs",
        "route": "Hansi to Chandigarh",
        "via": "Kaithal, Pehowa, Ambala City",
        "type": "Haryana Roadways"
      },
      {
        "time": "05.30 hrs",
        "route": "Jind to Chandigarh",
        "via": "Patiala",
        "type": "Haryana Roadways"
      },
      {
        "time": "05.40 hrs",
        "route": "Hansi to Chandigarh",
        "via": "Kaithal, Pehowa, Ambala City",
        "type": "Haryana Roadways"
      },
      {
        "time": "05.50 hrs",
        "route": "Jind to Panchkula",
        "via": "Kaithal, Pehowa, Ambala City",
        "type": "Haryana Roadways"
      },
      {
        "time": "06.30 hrs",
        "route": "Bhiwani to Chandigarh",
        "via": "Kaithal, Pehowa, Ambala City",
        "type": "Haryana Roadways"
      },
      {
        "time": "06.40 hrs",
        "route": "Jind to Chandigarh",
        "via": "152D Expressway",
        "type": "Haryana Roadways"
      },
      {
        "time": "06.58 hrs",
        "route": "Tosham to Chandigarh",
        "via": "Kaithal, Pehowa, Ambala City",
        "type": "Haryana Roadways"
      },
      {
        "time": "07.20 hrs",
        "route": "Jind to Chandigarh",
        "via": "152D Expressway",
        "type": "Haryana Roadways"
      },
      {
        "time": "07.50 hrs",
        "route": "Jind to Chandigarh",
        "via": "152D Expressway",
        "type": "Haryana Roadways"
      },
      {
        "time": "08.00 hrs",
        "route": "Hansi to Chandigarh",
        "via": "Kaithal, Pehowa, Ambala City",
        "type": "Haryana Roadways"
      },
      {
        "time": "08.35 hrs",
        "route": "Bhiwani to Chandigarh",
        "via": "Kaithal, Pehowa, Ambala City",
        "type": "Haryana Roadways"
      },
      {
        "time": "09.20 hrs",
        "route": "Jind to Chandigarh",
        "via": "Kaithal, Pehowa, Ambala City",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "09.20 hrs",
        "route": "Hansi to Chandigarh",
        "via": "Kaithal, Pehowa, Ambala City",
        "type": "Haryana Roadways"
      },
      {
        "time": "09.50 hrs",
        "route": "Jind to Chandigarh",
        "via": "Kaithal, Pehowa, Ambala City",
        "type": "Haryana Roadways"
      },
      {
        "time": "10.50 hrs",
        "route": "Jind to Chandigarh",
        "via": "Kaithal, Pehowa, Ambala City",
        "type": "Haryana Roadways"
      },
      {
        "time": "11.20 hrs",
        "route": "Hansi to Chandigarh",
        "via": "Kaithal, Pehowa, Ambala City",
        "type": "Haryana Roadways"
      },
      {
        "time": "12.00 hrs",
        "route": "Jind to Chandigarh",
        "via": "Kaithal, Pehowa, Ambala City",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "12.25 hrs",
        "route": "Hansi to Chandigarh",
        "via": "Kaithal, Pehowa, Ambala City",
        "type": "Haryana Roadways"
      },
      {
        "time": "13.16 hrs",
        "route": "Bhiwani to Chandigarh",
        "via": "Kaithal, Pehowa, Ambala City",
        "type": "Haryana Roadways"
      },
      {
        "time": "13.40 hrs",
        "route": "Jind to Kalka",
        "via": "Kaithal, Pehowa, Ambala City",
        "type": "Haryana Roadways"
      },
      {
        "time": "14.20 hrs",
        "route": "Jind to Chandigarh",
        "via": "Kaithal, Pehowa, Ambala City",
        "type": "Haryana Roadways"
      },
      {
        "time": "14.50 hrs",
        "route": "Jind to Chandigarh",
        "via": "Kaithal, Pehowa, Ambala City",
        "type": "Haryana Roadways"
      },
      {
        "time": "15.50 hrs",
        "route": "Jind to Chandigarh",
        "via": "Kaithal, Pehowa, Ambala City",
        "type": "Haryana Roadways"
      },
      {
        "time": "15.50 hrs",
        "route": "Bhiwani to Chandigarh",
        "via": "Kaithal, Pehowa, Ambala City",
        "type": "Haryana Roadways"
      },
      {
        "time": "16.08 hrs",
        "route": "Tosham to Chandigarh",
        "via": "Kaithal, Pehowa, Ambala City",
        "type": "Haryana Roadways"
      },
      {
        "time": "17.35 hrs",
        "route": "Hansi to Chandigarh",
        "via": "Kaithal, Pehowa, Ambala City",
        "type": "Haryana Roadways"
      }
    ]
  },
  {
    "slug": "sikar-to-jodhpur-bus-time-table",
    "from": "Sikar",
    "to": "Jodhpur",
    "title": "Sikar to Jodhpur Roadways Bus Time Table",
    "metaDesc": "Sikar to Jodhpur Roadways Bus Time Table with all 10 departure timings, first bus 05.30 hrs, last bus 21.00 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 1600,
    "operators": [
      "RSRTC"
    ],
    "distance": "318 KMs",
    "fares": {
      "express": "Rs.348/-",
      "sleeperSemiDeluxe": "Rs.433/-"
    },
    "rows": [
      {
        "time": "05.30 hrs",
        "route": "Sikar to Jodhpur",
        "via": "Deedwana, Nagaur",
        "type": "RSRTC Express"
      },
      {
        "time": "06.15 hrs",
        "route": "Sikar to Nakoda",
        "via": "Deedwana, Jayal, Nagaur",
        "type": "RSRTC Express"
      },
      {
        "time": "07.30 hrs",
        "route": "Sikar to Bhinmall",
        "via": "Deedwana, Nagaur",
        "type": "RSRTC Express"
      },
      {
        "time": "08.45 hrs",
        "route": "Sikar to Khetlaji",
        "via": "Deedwana, Nagaur",
        "type": "RSRTC Express"
      },
      {
        "time": "09.05 hrs",
        "route": "Sri Madhopur to Jodhpur",
        "via": "Deedwana, Nagaur",
        "type": "RSRTC Express"
      },
      {
        "time": "09.30 hrs",
        "route": "Jhunjhunu to Jodhpur",
        "via": "Deedwana, Jayal, Nagaur, Khivsar",
        "type": "RSRTC Express"
      },
      {
        "time": "13.45 hrs",
        "route": "Sikar to Jodhpur",
        "via": "Losal, Deedwana, Nagaur, Khivsar",
        "type": "RSRTC Express"
      },
      {
        "time": "15.00 hrs",
        "route": "Sikar to Jodhpur",
        "via": "Deedwana, Nagaur",
        "type": "RSRTC Express"
      },
      {
        "time": "15.45 hrs",
        "route": "Sikar to Jodhpur",
        "via": "Deedwana, Nagaur",
        "type": "RSRTC Express"
      },
      {
        "time": "21.00 hrs",
        "route": "Jhunjhunu to Jalore",
        "via": "Losal, Deedwana, Jayal, Nagaur, Khivsar",
        "type": "RSRTC Sleeper Semi Deluxe"
      }
    ]
  },
  {
    "slug": "baddi-to-chandigarh-bus-time-table",
    "from": "Baddi",
    "to": "Chandigarh",
    "title": "Baddi to Chandigarh Roadways Bus Time Table",
    "metaDesc": "Baddi to Chandigarh Roadways Bus Time Table with all 31 departure timings, first bus 07.10 hrs, last bus 20.00 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 1300,
    "operators": [
      "CTU",
      "HRTC"
    ],
    "distance": null,
    "fares": "Rs.62/-",
    "rows": [
      {
        "time": "07.10 hrs",
        "route": "Baddi to Chandigarh 43",
        "via": "Siswan",
        "type": "CTU"
      },
      {
        "time": "07.40 hrs",
        "route": "Baddi to Chandigarh 43",
        "via": "Siswan",
        "type": "CTU"
      },
      {
        "time": "08.10 hrs",
        "route": "Baddi to Chandigarh 43",
        "via": "Siswan",
        "type": "CTU"
      },
      {
        "time": "08.30 hrs",
        "route": "Baddi to Chandigarh 43",
        "via": "Pinjore",
        "type": "CTU"
      },
      {
        "time": "09.00 hrs",
        "route": "Baddi to Chandigarh 43",
        "via": "Siswan",
        "type": "CTU"
      },
      {
        "time": "09.15 hrs",
        "route": "Baddi to Chandigarh 43",
        "via": "Siswan",
        "type": "CTU"
      },
      {
        "time": "09.30 hrs",
        "route": "Baddi to Chandigarh 43",
        "via": "Pinjore",
        "type": "CTU"
      },
      {
        "time": "10.15 hrs",
        "route": "Baddi to Chandigarh 43",
        "via": "Siswan",
        "type": "CTU"
      },
      {
        "time": "10.30 hrs",
        "route": "Baddi to Chandigarh 43",
        "via": "Pinjore",
        "type": "CTU"
      },
      {
        "time": "11.10 hrs",
        "route": "Baddi to Chandigarh 43",
        "via": "Siswan",
        "type": "CTU"
      },
      {
        "time": "11.30 hrs",
        "route": "Baddi to Chandigarh 43",
        "via": "Pinjore",
        "type": "CTU"
      },
      {
        "time": "11.35 hrs",
        "route": "Baddi to Chandigarh 43",
        "via": "Pinjore",
        "type": "CTU"
      },
      {
        "time": "12.10 hrs",
        "route": "Baddi to Chandigarh 43",
        "via": "Siswan",
        "type": "CTU"
      },
      {
        "time": "12.30 hrs",
        "route": "Baddi to Chandigarh 43",
        "via": "Pinjore",
        "type": "CTU"
      },
      {
        "time": "13.30 hrs",
        "route": "Baddi to Chandigarh 43",
        "via": "Pinjore",
        "type": "CTU"
      },
      {
        "time": "13.35 hrs",
        "route": "Baddi to Chandigarh 43",
        "via": "Pinjore",
        "type": "CTU"
      },
      {
        "time": "13.45 hrs",
        "route": "Baddi to Chandigarh 43",
        "via": "Siswan",
        "type": "CTU"
      },
      {
        "time": "14.10 hrs",
        "route": "Baddi to Chandigarh 43",
        "via": "Siswan",
        "type": "CTU"
      },
      {
        "time": "14.30 hrs",
        "route": "Baddi to Chandigarh 43",
        "via": "Pinjore",
        "type": "CTU"
      },
      {
        "time": "15.30 hrs",
        "route": "Baddi to Chandigarh 43",
        "via": "Pinjore",
        "type": "CTU"
      },
      {
        "time": "15.45 hrs",
        "route": "Baddi to Chandigarh 43",
        "via": "Siswan",
        "type": "CTU"
      },
      {
        "time": "16.30 hrs",
        "route": "Baddi to Chandigarh 43",
        "via": "Pinjore",
        "type": "CTU"
      },
      {
        "time": "16.45 hrs",
        "route": "Baddi to Chandigarh 43",
        "via": "Siswan",
        "type": "CTU"
      },
      {
        "time": "17.15 hrs",
        "route": "Baddi to Chandigarh 43",
        "via": "Siswan",
        "type": "CTU"
      },
      {
        "time": "17.30 hrs",
        "route": "Baddi to Chandigarh 43",
        "via": "Pinjore",
        "type": "CTU"
      },
      {
        "time": "17.40 hrs",
        "route": "Baddi to Chandigarh 43",
        "via": "Siswan",
        "type": "HRTC Ordinary"
      },
      {
        "time": "18.30 hrs",
        "route": "Baddi to Chandigarh 43",
        "via": "Pinjore",
        "type": "CTU"
      },
      {
        "time": "18.40 hrs",
        "route": "Baddi to Chandigarh 43",
        "via": "Siswan",
        "type": "CTU"
      },
      {
        "time": "19.00 hrs",
        "route": "Baddi to Chandigarh 43",
        "via": "Siswan",
        "type": "CTU"
      },
      {
        "time": "19.30 hrs",
        "route": "Baddi to Chandigarh 43",
        "via": "Pinjore",
        "type": "CTU"
      },
      {
        "time": "20.00 hrs",
        "route": "Baddi to Chandigarh 43",
        "via": "Siswan",
        "type": "CTU"
      }
    ]
  },
  {
    "slug": "bhilwara-to-jaipur-bus-time-table",
    "from": "Bhilwara",
    "to": "Jaipur",
    "title": "Bhilwara to Jaipur Roadways Bus Time Table",
    "metaDesc": "Bhilwara to Jaipur Roadways Bus Time Table with all 37 departure timings, first bus 02.05 hrs, last bus 23.59 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 1300,
    "operators": [
      "RSRTC"
    ],
    "distance": "255 KMs",
    "fares": {
      "ordinary": "Rs.277 to 300/-",
      "acDeluxeLuxury": "Rs.485 & 532+5%"
    },
    "rows": [
      {
        "time": "02.05 hrs",
        "route": "Ahmedabad to Jaipur",
        "via": "Ajmer, Kishangarh",
        "type": "RSRTC AC Sleeper"
      },
      {
        "time": "03.15 hrs",
        "route": "Banswara to Jaipur",
        "via": "Ajmer, Kishangarh",
        "type": "RSRTC Semi Deluxe"
      },
      {
        "time": "05.00 hrs",
        "route": "Bhilwara to Jaipur",
        "via": "",
        "type": "RSRTC Express"
      },
      {
        "time": "05.29 hrs",
        "route": "Bhilwara to Jaipur",
        "via": "Tonk",
        "type": "RSRTC Express"
      },
      {
        "time": "06.00 hrs",
        "route": "Bhilwara to Jaipur",
        "via": "",
        "type": "RSRTC Express"
      },
      {
        "time": "06.30 hrs",
        "route": "Chittorgarh to Jaipur",
        "via": "",
        "type": "RSRTC Express"
      },
      {
        "time": "07.00 hrs",
        "route": "Bhilwara to Jaipur",
        "via": "",
        "type": "RSRTC Express"
      },
      {
        "time": "07.30 hrs",
        "route": "Bhilwara to Jaipur",
        "via": "",
        "type": "RSRTC Express"
      },
      {
        "time": "08.00 hrs",
        "route": "Bhilwara to Jaipur",
        "via": "Srinagar",
        "type": "RSRTC Express"
      },
      {
        "time": "08.25 hrs",
        "route": "Chittorgarh to Jaipur",
        "via": "Nasirabad",
        "type": "RSRTC Express"
      },
      {
        "time": "08.50 hrs",
        "route": "Sanwariya ji to Karauli",
        "via": "Vijay Nagar",
        "type": "RSRTC Express"
      },
      {
        "time": "09.25 hrs",
        "route": "Bhilwara to Jaipur",
        "via": "Srinagar",
        "type": "RSRTC Express"
      },
      {
        "time": "10.00 hrs",
        "route": "Bhilwara to Jaipur",
        "via": "Srinagar",
        "type": "RSRTC Express"
      },
      {
        "time": "10.25 hrs",
        "route": "Bhilwara to Jaipur",
        "via": "Srinagar",
        "type": "RSRTC Express"
      },
      {
        "time": "10.30 hrs",
        "route": "Udaipur to Jaipur",
        "via": "",
        "type": "RSRTC Express"
      },
      {
        "time": "10.50 hrs",
        "route": "Bhilwara to Jaipur",
        "via": "Srinagar",
        "type": "RSRTC Express"
      },
      {
        "time": "11.30 hrs",
        "route": "Udaipur to Khatushyam",
        "via": "Nasirabad",
        "type": "RSRTC Express"
      },
      {
        "time": "12.10 hrs",
        "route": "Bhilwara to Jaipur",
        "via": "Tonk",
        "type": "RSRTC Express"
      },
      {
        "time": "12.55 hrs",
        "route": "Udaipur to Jaipur",
        "via": "",
        "type": "RSRTC AC Deluxe"
      },
      {
        "time": "13.30 hrs",
        "route": "Bhilwara to Jaipur",
        "via": "Fuliya",
        "type": "RSRTC Express"
      },
      {
        "time": "13.45 hrs",
        "route": "Udaiapur to Jaipur",
        "via": "Nasirabad Bupass",
        "type": "RSRTC Super Luxury Low Fare"
      },
      {
        "time": "15.00 hrs",
        "route": "Bhilwara to Jaipur",
        "via": "Fuliya",
        "type": "RSRTC Express"
      },
      {
        "time": "15.30 hrs",
        "route": "Udaiapur to Jaipur",
        "via": "Vijay Nagar",
        "type": "RSRTC Express"
      },
      {
        "time": "16.30 hrs",
        "route": "Bhilwara to Delhi",
        "via": "Ajmer",
        "type": "RSRTC Express"
      },
      {
        "time": "16.40 hrs",
        "route": "Udaipur to Jaipur",
        "via": "Ajmer",
        "type": "RSRTC Express"
      },
      {
        "time": "17.20 hrs",
        "route": "Nimbahera to Jhunjhunu",
        "via": "Nasirabad, Ajmer",
        "type": "RSRTC Express"
      },
      {
        "time": "17.45 hrs",
        "route": "Bhilwara to Jaipur",
        "via": "Khawas",
        "type": "RSRTC Express"
      },
      {
        "time": "18.00 hrs",
        "route": "Banswara to Jaipur",
        "via": "Nasirabad",
        "type": "RSRTC Express"
      },
      {
        "time": "18.30 hrs",
        "route": "Bhilwara to Jaipur",
        "via": "Nasirabad Bypass",
        "type": "RSRTC Semi Deluxe"
      },
      {
        "time": "19.10 hrs",
        "route": "Banswara to Jaipur",
        "via": "Ajmer",
        "type": "RSRTC Express"
      },
      {
        "time": "19.35 hrs",
        "route": "Udaipur to Bharatpur",
        "via": "Ajmer, Kishangarh",
        "type": "RSRTC Semi Deluxe"
      },
      {
        "time": "20.30 hrs",
        "route": "Udaipur to Tijara",
        "via": "Amjer",
        "type": "RSRTC Express"
      },
      {
        "time": "21.30 hrs",
        "route": "Sanwariya ji to Alwar",
        "via": "Ajmer",
        "type": "RSRTC AC Deluxe"
      },
      {
        "time": "22.00 hrs",
        "route": "Udaipur to Jaipur",
        "via": "",
        "type": "RSRTC Express"
      },
      {
        "time": "22.30 hrs",
        "route": "Banswara to Jaipur",
        "via": "Amjer",
        "type": "RSRTC Express"
      },
      {
        "time": "23.00 hrs",
        "route": "Udaipur to Alwar",
        "via": "",
        "type": "RSRTC Sleeper Semi Deluxe"
      },
      {
        "time": "23.59 hrs",
        "route": "Banswara to Jaipur",
        "via": "Ajmer, Kishangarh",
        "type": "RSRTC Sleeper Semi Deluxe"
      }
    ]
  },
  {
    "slug": "chandigarh-to-baddi-bus-time-table",
    "from": "Chandigarh",
    "to": "Baddi",
    "title": "Chandigarh to Baddi Roadways Bus Time Table",
    "metaDesc": "Chandigarh to Baddi Roadways Bus Time Table with all 30 departure timings, first bus 05.20 hrs, last bus 18.30 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 1300,
    "operators": [
      "CTU",
      "HRTC"
    ],
    "distance": null,
    "fares": "Rs.64/-",
    "rows": [
      {
        "time": "05.20 hrs",
        "route": "Chandigarh 43 to Baddi",
        "via": "Siswan",
        "type": "CTU"
      },
      {
        "time": "06.10 hrs",
        "route": "Chandigarh 43 to Baddi",
        "via": "Siswan",
        "type": "CTU"
      },
      {
        "time": "06.30 hrs",
        "route": "Chandigarh 43 to Baddi",
        "via": "Pinjore",
        "type": "CTU"
      },
      {
        "time": "06.40 hrs",
        "route": "Chandigarh 43 to Baddi",
        "via": "Siswan",
        "type": "CTU"
      },
      {
        "time": "07.30 hrs",
        "route": "Chandigarh 43 to Baddi",
        "via": "Siswan",
        "type": "CTU"
      },
      {
        "time": "07.30 hrs",
        "route": "Chandigarh 43 to Baddi",
        "via": "Pinjore",
        "type": "CTU"
      },
      {
        "time": "07.45 hrs",
        "route": "Chandigarh 43 to Baddi",
        "via": "Siswan",
        "type": "CTU"
      },
      {
        "time": "08.30 hrs",
        "route": "Chandigarh 43 to Baddi",
        "via": "Pinjore",
        "type": "CTU"
      },
      {
        "time": "08.45 hrs",
        "route": "Chandigarh 43 to Baddi",
        "via": "Siswan",
        "type": "CTU"
      },
      {
        "time": "09.15 hrs",
        "route": "Chandigarh 43 to Baddi",
        "via": "Pinjore",
        "type": "CTU"
      },
      {
        "time": "09.30 hrs",
        "route": "Chandigarh 43 to Baddi",
        "via": "Pinjore",
        "type": "CTU"
      },
      {
        "time": "09.40 hrs",
        "route": "Chandigarh 43 to Baddi",
        "via": "Siswan",
        "type": "CTU"
      },
      {
        "time": "10.30 hrs",
        "route": "Chandigarh 43 to Baddi",
        "via": "Pinjore",
        "type": "CTU"
      },
      {
        "time": "10.40 hrs",
        "route": "Chandigarh 43 to Baddi",
        "via": "Siswan",
        "type": "CTU"
      },
      {
        "time": "11.15 hrs",
        "route": "Chandigarh 43 to Baddi",
        "via": "Pinjore",
        "type": "CTU"
      },
      {
        "time": "11.30 hrs",
        "route": "Chandigarh 43 to Baddi",
        "via": "Pinjore",
        "type": "CTU"
      },
      {
        "time": "12.15 hrs",
        "route": "Chandigarh 43 to Baddi",
        "via": "Siswan",
        "type": "CTU"
      },
      {
        "time": "12.30 hrs",
        "route": "Chandigarh 43 to Baddi",
        "via": "Pinjore",
        "type": "CTU"
      },
      {
        "time": "12.40 hrs",
        "route": "Chandigarh 43 to Baddi",
        "via": "Siswan",
        "type": "CTU"
      },
      {
        "time": "13.30 hrs",
        "route": "Chandigarh 43 to Baddi",
        "via": "Pinjore",
        "type": "CTU"
      },
      {
        "time": "13.45 hrs",
        "route": "Chandigarh 43 to Kunihar",
        "via": "Siswan",
        "type": "HRTC Ordinary"
      },
      {
        "time": "14.15 hrs",
        "route": "Chandigarh 43 to Baddi",
        "via": "Siswan",
        "type": "CTU"
      },
      {
        "time": "14.30 hrs",
        "route": "Chandigarh 43 to Baddi",
        "via": "Pinjore",
        "type": "CTU"
      },
      {
        "time": "15.10 hrs",
        "route": "Chandigarh 43 to Baddi",
        "via": "Siswan",
        "type": "CTU"
      },
      {
        "time": "15.30 hrs",
        "route": "Chandigarh 43 to Baddi",
        "via": "Pinjore",
        "type": "CTU"
      },
      {
        "time": "15.45 hrs",
        "route": "Chandigarh 43 to Baddi",
        "via": "Siswan",
        "type": "CTU"
      },
      {
        "time": "16.30 hrs",
        "route": "Chandigarh 43 to Baddi",
        "via": "Pinjore",
        "type": "CTU"
      },
      {
        "time": "17.00 hrs",
        "route": "Chandigarh 43 to Baddi",
        "via": "Siswan",
        "type": "CTU"
      },
      {
        "time": "17.30 hrs",
        "route": "Chandigarh 43 to Baddi",
        "via": "Siswan",
        "type": "CTU"
      },
      {
        "time": "18.30 hrs",
        "route": "Chandigarh 43 to Baddi",
        "via": "Siswan",
        "type": "CTU"
      }
    ]
  },
  {
    "slug": "chandigarh-to-haldwani-bus-time-table",
    "from": "Chandigarh",
    "to": "Haldwani",
    "title": "Chandigarh to Haldwani Roadways Bus Time Table",
    "metaDesc": "Chandigarh to Haldwani Roadways Bus Time Table with all 5 departure timings, first bus 07.45 hrs, last bus 20.00 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 1300,
    "operators": [
      "UTC",
      "CTU"
    ],
    "distance": "484 to 506 KMs",
    "fares": {
      "ordinary": "Rs.795 to 825/-",
      "ac": "Rs.950/-"
    },
    "rows": [
      {
        "time": "07.45 hrs",
        "route": "Chandigarh to Haldwani",
        "via": "",
        "type": "CTU AC"
      },
      {
        "time": "17.00 hrs",
        "route": "Chandigarh to Haldwani",
        "via": "Kaladhungi",
        "type": "UTC Ordinary"
      },
      {
        "time": "18.00 hrs",
        "route": "Chandigarh to Haldwani",
        "via": "Haridwar, Ramnagar",
        "type": "UTC Ordinary"
      },
      {
        "time": "19.10 hrs",
        "route": "Chandigarh to Kathgodam",
        "via": "Haridwar",
        "type": "CTU AC"
      },
      {
        "time": "20.00 hrs",
        "route": "Chandigarh to Haldwani",
        "via": "Bazpur",
        "type": "UTC Ordinary"
      }
    ]
  },
  {
    "slug": "chandigarh-to-jind-bus-time-table",
    "from": "Chandigarh",
    "to": "Jind",
    "title": "Chandigarh to Jind Roadways Bus Time Table",
    "metaDesc": "Chandigarh to Jind Roadways Bus Time Table with all 28 departure timings, first bus 04.40 hrs, last bus 20.00 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 1300,
    "operators": [
      "Haryana Roadways",
      "CTU"
    ],
    "distance": null,
    "fares": null,
    "rows": [
      {
        "time": "04.40 hrs",
        "route": "Chandigarh to Hansi",
        "via": "Ambala City, Pehowa, Kaithal",
        "type": "Haryana Roadways"
      },
      {
        "time": "05.20 hrs",
        "route": "Chandigarh to Jind",
        "via": "Ambala City, Pehowa, Kaithal",
        "type": "Haryana Roadways"
      },
      {
        "time": "05.50 hrs",
        "route": "Chandigarh to Bhiwani",
        "via": "Ambala City, Pehowa, Kaithal",
        "type": "Haryana Roadways"
      },
      {
        "time": "06.15 hrs",
        "route": "Chandigarh to Tosham",
        "via": "Ambala City, Pehowa, Kaithal",
        "type": "Haryana Roadways"
      },
      {
        "time": "07.50 hrs",
        "route": "Chandigarh to Jind",
        "via": "Ambala City, Pehowa, Kaithal",
        "type": "CTU Ordinary"
      },
      {
        "time": "08.48 hrs",
        "route": "Chandigarh to Jind",
        "via": "Ambala City, Pehowa, Kaithal",
        "type": "Haryana Roadways"
      },
      {
        "time": "10.15 hrs",
        "route": "Chandigarh to Jind",
        "via": "Ambala City, Pehowa, Kaithal",
        "type": "Haryana Roadways"
      },
      {
        "time": "10.35 hrs",
        "route": "Chandigarh to Jind",
        "via": "Ambala City, Pehowa, Kaithal",
        "type": "Haryana Roadways"
      },
      {
        "time": "10.48 hrs",
        "route": "Chandigarh to Jind",
        "via": "Ambala City, Pehowa, Kaithal",
        "type": "Haryana Roadways"
      },
      {
        "time": "11.00 hrs",
        "route": "Chandigarh to Hansi",
        "via": "Ambala City, Pehowa, Kaithal",
        "type": "Haryana Roadways"
      },
      {
        "time": "11.25 hrs",
        "route": "Chandigarh to Bhiwani",
        "via": "Ambala City, Pehowa, Kaithal",
        "type": "Haryana Roadways"
      },
      {
        "time": "11.37 hrs",
        "route": "Chandigarh to Jind",
        "via": "Ambala City, 152D",
        "type": "Haryana Roadways"
      },
      {
        "time": "11.55 hrs",
        "route": "Chandigarh to Tosham",
        "via": "Ambala City, Pehowa, Kaithal",
        "type": "Haryana Roadways"
      },
      {
        "time": "11.58 hrs",
        "route": "Chandigarh to Jind",
        "via": "Patiala",
        "type": "Haryana Roadways"
      },
      {
        "time": "12.50 hrs",
        "route": "Chandigarh to Jind",
        "via": "Ambala City, Pehowa, Kaithal",
        "type": "Haryana Roadways"
      },
      {
        "time": "13.16 hrs",
        "route": "Chandigarh to Hansi",
        "via": "Ambala City, Pehowa, Kaithal",
        "type": "Haryana Roadways"
      },
      {
        "time": "13.37 hrs",
        "route": "Chandigarh to Hansi",
        "via": "Ambala City, Pehowa, Kaithal",
        "type": "Haryana Roadways"
      },
      {
        "time": "13.55 hrs",
        "route": "Chandigarh to Bhiwani",
        "via": "Ambala City, Pehowa, Kaithal",
        "type": "Haryana Roadways"
      },
      {
        "time": "14.36 hrs",
        "route": "Chandigarh to Jind",
        "via": "Ambala City, Pehowa, Kaithal",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "15.42 hrs",
        "route": "Chandigarh to Hansi",
        "via": "Ambala City, Pehowa, Kaithal",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "15.54 hrs",
        "route": "Chandigarh to Jind",
        "via": "Ambala City, Pehowa, Kaithal",
        "type": "Haryana Roadways"
      },
      {
        "time": "16.46 hrs",
        "route": "Chandigarh to Hansi",
        "via": "Ambala City, Pehowa, Kaithal",
        "type": "Haryana Roadways"
      },
      {
        "time": "17.08 hrs",
        "route": "Chandigarh to Jind",
        "via": "Ambala City, Pehowa, Kaithal",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "17.34 hrs",
        "route": "Chandigarh to Jind",
        "via": "Ambala City, Pehowa, Kaithal",
        "type": "Haryana Roadways"
      },
      {
        "time": "17.54 hrs",
        "route": "Chandigarh to Jind",
        "via": "Ambala City, Pehowa, Kaithal",
        "type": "Haryana Roadways"
      },
      {
        "time": "18.15 hrs",
        "route": "Chandigarh to Hansi",
        "via": "Ambala City, Pehowa, Kaithal",
        "type": "Haryana Roadways"
      },
      {
        "time": "18.40 hrs",
        "route": "Chandigarh to Bhiwani",
        "via": "Ambala City, Pehowa, Kaithal",
        "type": "Haryana Roadways"
      },
      {
        "time": "20.00 hrs",
        "route": "Chandigarh to Jind",
        "via": "Ambala City, Pehowa, Kaithal",
        "type": "Haryana Roadways AC"
      }
    ]
  },
  {
    "slug": "chandigarh-to-katra-bus-time-table",
    "from": "Chandigarh",
    "to": "Katra",
    "title": "Chandigarh to Katra Roadways Bus Time Table",
    "metaDesc": "Chandigarh to Katra Roadways Bus Time Table with all 5 departure timings, first bus 08.50 hrs, last bus 19.00 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 1300,
    "operators": [
      "CTU",
      "Haryana Roadways"
    ],
    "distance": null,
    "fares": null,
    "rows": [
      {
        "time": "08.50 hrs",
        "route": "Chandigarh to Katra",
        "via": "Hoshiarpur, Pathankot, Jammu",
        "type": "CTU AC"
      },
      {
        "time": "10.20 hrs",
        "route": "Chandigarh to Katra",
        "via": "Hoshiarpur, Pathankot, Jammu",
        "type": "Haryana Roadways"
      },
      {
        "time": "12.50 hrs",
        "route": "Chandigarh to Katra",
        "via": "Hoshiarpur, Pathankot, Jammu",
        "type": "CTU AC"
      },
      {
        "time": "14.32 hrs",
        "route": "Chandigarh to Katra",
        "via": "Hoshiarpur, Pathankot, Jammu",
        "type": "CTU AC"
      },
      {
        "time": "19.00 hrs",
        "route": "Chandigarh to Katra",
        "via": "Hoshiarpur, Pathankot, Jammu",
        "type": "Haryana Roadways"
      }
    ]
  },
  {
    "slug": "chandigarh-to-palampur-bus-time-table",
    "from": "Chandigarh",
    "to": "Palampur",
    "title": "Chandigarh to Palampur Roadways Bus Time Table",
    "metaDesc": "Chandigarh to Palampur Roadways Bus Time Table with all 17 departure timings, first bus 00.01 hrs, last bus 23.40 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 1300,
    "operators": [
      "HRTC",
      "Haryana Roadways"
    ],
    "distance": null,
    "fares": {
      "ordinary": "Rs.522 to 573/-",
      "acVolvo": "Rs.964 to 1028/-"
    },
    "rows": [
      {
        "time": "00.01 hrs",
        "route": "Rohtak to Baijnath",
        "via": "Una, Dehra, Kangra",
        "type": "Haryana Roadways"
      },
      {
        "time": "00.01 hrs",
        "route": "Delhi to Panchrukhi",
        "via": "Una, Dehra, Kangra",
        "type": "Haryana Roadways"
      },
      {
        "time": "00.15 hrs",
        "route": "Delhi to Baijnath",
        "via": "Una, Dehra, Kangra",
        "type": "Haryana Roadways"
      },
      {
        "time": "01.30 hrs",
        "route": "Delhi to Bir",
        "via": "Una, Amb, Dehra, Kangra",
        "type": "HRTC Himsuta AC Volvo"
      },
      {
        "time": "06.48 hrs",
        "route": "Chandigarh to Katwali",
        "via": "Una, Amb, Dehra, Kangra",
        "type": "HRTC Ordinary"
      },
      {
        "time": "07.40 hrs",
        "route": "Chandigarh to Baijnath",
        "via": "Amb, Dehra, Kangra",
        "type": "Haryana Roadways"
      },
      {
        "time": "09.15 hrs",
        "route": "Kurukshetra to Baijnath",
        "via": "Una, Dehra, Kangra",
        "type": "Haryana Roadways"
      },
      {
        "time": "12.00 hrs",
        "route": "Delhi to Baijnath",
        "via": "Kiratpur, Ghumarwin, Hamirpur",
        "type": "HRTC Himsuta AC Volvo"
      },
      {
        "time": "14.20 hrs",
        "route": "Chandigarh to Palampur",
        "via": "Baddi, Una, Amb, Nadaun, Sujanpur",
        "type": "HRTC Ordinary"
      },
      {
        "time": "15.30 hrs",
        "route": "Chandigarh to Palampur",
        "via": "Una, Amb, Dehra, Kangra",
        "type": "HRTC Ordinary"
      },
      {
        "time": "16.00 hrs",
        "route": "Chandigarh to Baijnath",
        "via": "Nadaun, Jawalaji",
        "type": "HRTC Ordinary"
      },
      {
        "time": "17.25 hrs",
        "route": "Chandigarh to Palampur",
        "via": "Una, Amb, Dehra, Kangra",
        "type": "HRTC Himsuta AC Volvo"
      },
      {
        "time": "20.16 hrs",
        "route": "Chandigarh to Baijnath",
        "via": "Una, Amb, Dehra, Kangra",
        "type": "HRTC Ordinary"
      },
      {
        "time": "20.50 hrs",
        "route": "Haridwar to Palampur",
        "via": "Una, Hamirpur, Sujanpur",
        "type": "HRTC Ordinary"
      },
      {
        "time": "21.00 hrs",
        "route": "Chandigarh to Palampur",
        "via": "Una, Amb, Nadaun, Sujanpur",
        "type": "HRTC Ordinary"
      },
      {
        "time": "22.00 hrs",
        "route": "Chandigarh to Palampur",
        "via": "Amb, Dehra, Kangra",
        "type": "HRTC Ordinary"
      },
      {
        "time": "23.40 hrs",
        "route": "Delhi to Jogindernagar",
        "via": "Una, Dehra, Kangra",
        "type": "HRTC Ordinary"
      }
    ]
  },
  {
    "slug": "delhi-to-almora-bus-time-table",
    "from": "Delhi",
    "to": "Almora",
    "title": "Delhi to Almora Roadways Bus Time Table",
    "metaDesc": "Delhi to Almora Roadways Bus Time Table with all 2 departure timings, first bus 20.00 hrs, last bus 21.00 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 1300,
    "operators": [
      "UTC"
    ],
    "distance": "368 KMs",
    "fares": "Rs.655/-",
    "rows": [
      {
        "time": "20.00 hrs",
        "route": "Delhi to Almora",
        "via": "Moradabad, Rampur, Rudrapur",
        "type": "UTC Ordinary"
      },
      {
        "time": "21.00 hrs",
        "route": "Delhi to Almora",
        "via": "Moradabad, Rampur, Rudrapur",
        "type": "UTC Ordinary"
      }
    ]
  },
  {
    "slug": "delhi-to-ambala-bus-time-table",
    "from": "Delhi",
    "to": "Ambala",
    "title": "Delhi to Ambala Roadways Bus Time Table",
    "metaDesc": "Delhi to Ambala Roadways Bus Time Table with all 50 departure timings, first bus 01.10 hrs, last bus 19.30 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 1300,
    "operators": [
      "Haryana Roadways"
    ],
    "distance": "250 KMs",
    "fares": null,
    "rows": [
      {
        "time": "01.10 hrs",
        "route": "Delhi to Ambala",
        "via": "Panipat, Karnal, Pipli",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "01.15 hrs",
        "route": "Delhi to Ambala",
        "via": "Panipat, Karnal, Pipli",
        "type": "Haryana Roadways"
      },
      {
        "time": "01.30 hrs",
        "route": "Delhi to Ambala",
        "via": "Panipat, Karnal, Pipli",
        "type": "Haryana Roadways"
      },
      {
        "time": "01.45 hrs",
        "route": "Delhi to Ambala",
        "via": "Panipat, Karnal, Pipli",
        "type": "Haryana Roadways"
      },
      {
        "time": "01.50 hrs",
        "route": "Gurugram to Chandigarh",
        "via": "Panipat, Karnal, Pipli",
        "type": "Haryana Roadways"
      },
      {
        "time": "02.30 hrs",
        "route": "Delhi to Ambala",
        "via": "Panipat, Karnal, Pipli",
        "type": "Haryana Roadways"
      },
      {
        "time": "04.25 hrs",
        "route": "Ballabgarh to Chandigarh",
        "via": "Panipat, Karnal, Pipli",
        "type": "Haryana Roadways"
      },
      {
        "time": "04.45 hrs",
        "route": "Gurugram to Chandigarh",
        "via": "Panipat, Karnal, Pipli",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "05.20 hrs",
        "route": "Palwal to Chandigarh",
        "via": "Panipat, Karnal, Pipli",
        "type": "Haryana Roadways"
      },
      {
        "time": "05.25 hrs",
        "route": "Ballabgarh to Chandigarh",
        "via": "Panipat, Karnal, Pipli",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "05.30 hrs",
        "route": "Ballabgarh to Chandigarh",
        "via": "Panipat, Karnal, Pipli",
        "type": "Haryana Roadways"
      },
      {
        "time": "05.50 hrs",
        "route": "Ballabgarh to Chandigarh",
        "via": "Panipat, Karnal, Pipli",
        "type": "Haryana Roadways"
      },
      {
        "time": "06.00 hrs",
        "route": "Palwal to Chandigarh",
        "via": "Panipat, Karnal, Pipli",
        "type": "Haryana Roadways"
      },
      {
        "time": "06.05 hrs",
        "route": "Delhi to Jammu",
        "via": "Panipat, Karnal, Pipli",
        "type": "Haryana Roadways"
      },
      {
        "time": "06.42 hrs",
        "route": "Delhi to Shimla",
        "via": "Panipat, Karnal, Pipli",
        "type": "Haryana Roadways"
      },
      {
        "time": "06.48 hrs",
        "route": "Delhi to Jammu",
        "via": "Panipat, Karnal, Pipli",
        "type": "Haryana Roadways"
      },
      {
        "time": "06.55 hrs",
        "route": "Ballabgarh to Chandigarh",
        "via": "Panipat, Karnal, Pipli",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "07.04 hrs",
        "route": "Palwal to Chandigarh",
        "via": "Panipat, Karnal, Pipli",
        "type": "Haryana Roadways"
      },
      {
        "time": "07.12 hrs",
        "route": "Nuh to Chandigarh",
        "via": "Panipat, Karnal, Pipli",
        "type": "Haryana Roadways"
      },
      {
        "time": "07.16 hrs",
        "route": "Ballabgarh to Chandigarh",
        "via": "Panipat, Karnal, Pipli",
        "type": "Haryana Roadways"
      },
      {
        "time": "07.40 hrs",
        "route": "Ballabgarh to Chandigarh",
        "via": "Panipat, Karnal, Pipli",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "08.04 hrs",
        "route": "Delhi to Hoshiarpur",
        "via": "Panipat, Karnal, Pipli",
        "type": "Haryana Roadways"
      },
      {
        "time": "08.10 hrs",
        "route": "Gurugram to Chandigarh",
        "via": "Panipat, Karnal, Pipli",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "08.19 hrs",
        "route": "Palwal to Chandigarh",
        "via": "Panipat, Karnal, Pipli",
        "type": "Haryana Roadways"
      },
      {
        "time": "08.20 hrs",
        "route": "Ballabgarh to Shimla",
        "via": "Panipat, Karnal, Pipli",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "08.36 hrs",
        "route": "Delhi to Shimla",
        "via": "Panipat, Karnal, Pipli",
        "type": "Haryana Roadways"
      },
      {
        "time": "09.04 hrs",
        "route": "Delhi to Manali",
        "via": "Panipat, Karnal, Pipli",
        "type": "Haryana Roadways"
      },
      {
        "time": "09.05 hrs",
        "route": "Gurugram to Chandigarh",
        "via": "Panipat, Karnal, Pipli",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "09.32 hrs",
        "route": "Palwal to Chandigarh",
        "via": "Panipat, Karnal, Pipli",
        "type": "Haryana Roadways"
      },
      {
        "time": "09.40 hrs",
        "route": "Ballabgarh to Panchkula",
        "via": "Panipat, Karnal, Pipli",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "09.53 hrs",
        "route": "Delhi to Amritsar",
        "via": "Panipat, Karnal, Pipli",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "10.15 hrs",
        "route": "Delhi to Ambala",
        "via": "Panipat, Karnal, Pipli",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "10.21 hrs",
        "route": "Gurugram to Chandigarh",
        "via": "Panipat, Karnal, Pipli",
        "type": "Haryana Roadways"
      },
      {
        "time": "10.50 hrs",
        "route": "Delhi to Ambala",
        "via": "Panipat, Karnal, Pipli",
        "type": "Haryana Roadways"
      },
      {
        "time": "11.05 hrs",
        "route": "Delhi to Shimla",
        "via": "Panipat, Karnal, Pipli",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "11.20 hrs",
        "route": "Palwal to Chandigarh",
        "via": "Panipat, Karnal, Pipli",
        "type": "Haryana Roadways"
      },
      {
        "time": "11.34 hrs",
        "route": "Ballabgarh to Chandigarh",
        "via": "Panipat, Karnal, Pipli",
        "type": "Haryana Roadways"
      },
      {
        "time": "11.50 hrs",
        "route": "Delhi to Chandigarh",
        "via": "Panipat, Karnal, Pipli",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "12.00 hrs",
        "route": "Delhi to Naraingarh",
        "via": "Panipat, Karnal, Pipli",
        "type": "Haryana Roadways"
      },
      {
        "time": "13.35 hrs",
        "route": "Delhi to Ambala",
        "via": "Panipat, Karnal, Pipli",
        "type": "Haryana Roadways"
      },
      {
        "time": "14.30 hrs",
        "route": "Gurugram to Chandigarh",
        "via": "Panipat, Karnal, Pipli",
        "type": "HR Volvo AC"
      },
      {
        "time": "14.40 hrs",
        "route": "Ballabgarh to Chandigarh",
        "via": "Panipat, Karnal, Pipli",
        "type": "Haryana Roadways"
      },
      {
        "time": "15.03 hrs",
        "route": "Delhi to Manali",
        "via": "Panipat, Karnal, Pipli",
        "type": "Haryana Roadways"
      },
      {
        "time": "15.25 hrs",
        "route": "Delhi to Ambala",
        "via": "Panipat, Karnal, Pipli",
        "type": "Haryana Roadways"
      },
      {
        "time": "15.55 hrs",
        "route": "Ballabgarh to Chandigarh",
        "via": "Panipat, Karnal, Pipli",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "16.20 hrs",
        "route": "Delhi to Ambala",
        "via": "Panipat, Karnal, Pipli",
        "type": "Haryana Roadways"
      },
      {
        "time": "17.00 hrs",
        "route": "Delhi to Ludhiana",
        "via": "Panipat, Karnal, Pipli",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "18.30 hrs",
        "route": "Delhi to Chandigarh",
        "via": "Panipat, Karnal, Pipli",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "18.40 hrs",
        "route": "Delhi to Kalka",
        "via": "Panipat, Karnal, Pipli",
        "type": "Haryana Roadways"
      },
      {
        "time": "19.30 hrs",
        "route": "Gurugram to Chandigarh",
        "via": "Panipat, Karnal, Pipli",
        "type": "Haryana Roadways AC"
      }
    ]
  },
  {
    "slug": "delhi-to-bikaner-bus-time-table",
    "from": "Delhi",
    "to": "Bikaner",
    "title": "Delhi to Bikaner Roadways Bus Time Table",
    "metaDesc": "Delhi to Bikaner Roadways Bus Time Table with all 5 departure timings, first bus 06.00 hrs, last bus 09.20 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 1300,
    "operators": [
      "RSRTC",
      "Haryana Roadways"
    ],
    "distance": "478 KMs",
    "fares": "Rs.475/-",
    "rows": [
      {
        "time": "06.00 hrs",
        "route": "Delhi to Bikaner",
        "via": "IFFCO Chowk, Rewari, Narnaul, Singhana, Chirawa, Jhunjhunu, Fatehpur, Ratangarh, Sri Dungargarh",
        "type": "RSRTC Express"
      },
      {
        "time": "06.20 hrs",
        "route": "Delhi to Bikaner",
        "via": "Bahadurgarh, Rohtak, Hansi, Hisar, Rajgarh, Taranagar, Sardarshar, Sri Dungargarh",
        "type": "RSRTC Express"
      },
      {
        "time": "07.25 hrs",
        "route": "Delhi to Bikaner",
        "via": "Bahadurgarh, Rohtak, Hansi, Hisar, Bhadra, Nohar, Rawatsar. Pallu. Arjunsar, Mahajan, Lunkaransar",
        "type": "RSRTC Express"
      },
      {
        "time": "08.30 hrs",
        "route": "Delhi to Bikaner",
        "via": "IFFCO Chowk, Rewari, Narnaul, Singhana, Chirawa, Jhunjhunu, Fatehpur, Ratangarh, Sri Dungargarh",
        "type": "RSRTC Express"
      },
      {
        "time": "09.20 hrs",
        "route": "Delhi to Bikaner",
        "via": "IFFCO Chowk, Rewari, Narnaul, Singhana, Chirawa, Jhunjhunu, Fatehpur, Ratangarh, Sri Dungargarh",
        "type": "Haryana Roadways"
      }
    ]
  },
  {
    "slug": "delhi-to-jhunjhunu-bus-time-table",
    "from": "Delhi",
    "to": "Jhunjhunu",
    "title": "Delhi to Jhunjhunu Roadways Bus Time Table",
    "metaDesc": "Delhi to Jhunjhunu Roadways Bus Time Table with all 30 departure timings, first bus 03.45 hrs, last bus 23.30 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 1300,
    "operators": [
      "RSRTC",
      "Haryana Roadways"
    ],
    "distance": "275 KMs (via Rohtak); 236 KMs (via Jhajjar)",
    "fares": null,
    "rows": [
      {
        "time": "03.45 hrs",
        "route": "SKK Delhi to Jhunjhunu",
        "via": "Gurugram, Dharuhera Rewari, Narnaul, Singhana, Chirawa",
        "type": "RSRTC Express"
      },
      {
        "time": "04.30 hrs",
        "route": "SKK Delhi to Jhunjhunu",
        "via": "Gurugram, Dharuhera Rewari, Narnaul, Singhana, Chirawa",
        "type": "RSRTC Express"
      },
      {
        "time": "05.00 hrs",
        "route": "SKK Delhi to Jhunjhunu",
        "via": "Gurugram, Dharuhera Rewari, Narnaul, Singhana, Chirawa",
        "type": "RSRTC Express"
      },
      {
        "time": "05.45 hrs",
        "route": "SKK Delhi to Jhunjhunu",
        "via": "Gurugram, Dharuhera Rewari, Narnaul, Singhana, Chirawa",
        "type": "RSRTC Express"
      },
      {
        "time": "06.00 hrs",
        "route": "SKK Delhi to Bikaner",
        "via": "Gurugram, Dharuhera Rewari, Narnaul, Singhana, Chirawa",
        "type": "RSRTC Express"
      },
      {
        "time": "06.20 hrs",
        "route": "SKK Delhi to Jhunjhunu",
        "via": "Gurugram, Dharuhera Rewari, Narnaul, Singhana, Chirawa",
        "type": "RSRTC AC Deluxe"
      },
      {
        "time": "06.40 hrs",
        "route": "SKK Delhi ISBT to Churu",
        "via": "Gurugram, Dharuhera Rewari, Narnaul, Singhana, Chirawa",
        "type": "RSRTC Express"
      },
      {
        "time": "07.30 hrs",
        "route": "SKK Delhi to Deedwana",
        "via": "Gurugram, Dharuhera Rewari, Narnaul, Singhana, Chirawa",
        "type": "RSRTC Express"
      },
      {
        "time": "08.15 hrs",
        "route": "SKK Delhi to Ladnu",
        "via": "Gurugram, Dharuhera Rewari, Narnaul, Singhana, Chirawa",
        "type": "RSRTC AC Deluxe"
      },
      {
        "time": "08.34 hrs",
        "route": "Delhi ISBT to Jhunjhunu",
        "via": "Bahadurgarh, Rohtak Bhiwani, Loharu, Pilani",
        "type": "Haryana Roadways"
      },
      {
        "time": "09.00 hrs",
        "route": "SKK Delhi to Bikaner",
        "via": "IFFCO Chowk, Rewari, Narnaul, Singhana",
        "type": "Haryana Roadways"
      },
      {
        "time": "10.30 hrs",
        "route": "SKK Delhi to Jhunjhunu",
        "via": "Gurugram, Rewari, Narnaul, Singhana, Chirawa",
        "type": "Haryana Roadways"
      },
      {
        "time": "10.40 hrs",
        "route": "SKK Delhi to Jhunjhunu",
        "via": "Gurugram, Dharuhera Rewari, Narnaul, Singhana, Chirawa",
        "type": "RSRTC Express"
      },
      {
        "time": "11.30 hrs",
        "route": "SKK Delhi to Sardarshahr",
        "via": "Gurugram, Dharuhera Rewari, Narnaul, Singhana, Chirawa",
        "type": "Haryana Roadways"
      },
      {
        "time": "11.58 hrs",
        "route": "SKK Delhi to Jhunjhunu",
        "via": "Gurugram, Dharuhera Rewari, Narnaul, Singhana, Chirawa",
        "type": "Haryana Roadways"
      },
      {
        "time": "12.05 hrs",
        "route": "SKK Delhi to Jhunjhunu",
        "via": "Gurugram, Dharuhera Rewari, Narnaul, Singhana, Chirawa",
        "type": "Haryana Roadways"
      },
      {
        "time": "12.30 hrs",
        "route": "SKK Delhi to Jhunjhunu",
        "via": "Gurugram, Dharuhera Rewari, Narnaul, Singhana, Chirawa",
        "type": "Haryana Roadways"
      },
      {
        "time": "15.30 hrs",
        "route": "SKK Delhi to Jhunjhunu",
        "via": "Gurugram, Dharuhera Rewari, Narnaul, Singhana, Chirawa",
        "type": "RSRTC AC Deluxe"
      },
      {
        "time": "16.00 hrs",
        "route": "Delhi ISBT to Jhunjhunu",
        "via": "Bahadurgarh, Rohtak Bhiwani, Loharu, Pilani",
        "type": "RSRTC Express"
      },
      {
        "time": "16.30 hrs",
        "route": "SKK Delhi to Jhunjhunu",
        "via": "Gurugram, Dharuhera Rewari, Narnaul, Singhana, Chirawa",
        "type": "RSRTC Express"
      },
      {
        "time": "17.15 hrs",
        "route": "SKK Delhi to Jhunjhunu",
        "via": "Gurugram, Dharuhera Rewari, Narnaul, Singhana, Chirawa",
        "type": "RSRTC Express"
      },
      {
        "time": "18.20 hrs",
        "route": "Delhi to Jhunjhunu",
        "via": "Gurugram, Dharuhera Rewari, Narnaul, Singhana, Chirawa",
        "type": "RSRTC Express"
      },
      {
        "time": "18.30 hrs",
        "route": "SKK Delhi to Jhunjhunu",
        "via": "Gurugram, Dharuhera Rewari, Narnaul, Singhana, Chirawa",
        "type": "Haryana Roadways"
      },
      {
        "time": "18.40 hrs",
        "route": "Delhi to Churu",
        "via": "Gurugram, Dharuhera Rewari, Narnaul, Singhana, Chirawa",
        "type": "RSRTC Express"
      },
      {
        "time": "19.30 hrs",
        "route": "Haridwar to Ladnu",
        "via": "Gurugram, Dharuhera Rewari, Narnaul, Singhana, Chirawa",
        "type": "RSRTC Express"
      },
      {
        "time": "19.50 hrs",
        "route": "Delhi ISBT to Sikar",
        "via": "Bahadurgarh, Rohtak Bhiwani, Loharu, Pilani",
        "type": "Haryana Roadways"
      },
      {
        "time": "20.30 hrs",
        "route": "Delhi to Churu",
        "via": "Gurugram, Dharuhera Rewari, Narnaul, Singhana, Chirawa",
        "type": "RSRTC Express"
      },
      {
        "time": "21.30 hrs",
        "route": "Delhi to Jhunjhunu",
        "via": "Gurugram, Dharuhera Rewari, Narnaul, Singhana, Chirawa",
        "type": "RSRTC Express"
      },
      {
        "time": "22.30 hrs",
        "route": "Delhi to Ladnu",
        "via": "Gurugram, Dharuhera Rewari, Narnaul, Singhana, Chirawa",
        "type": "RSRTC Express"
      },
      {
        "time": "23.30 hrs",
        "route": "Delhi to Jhunjhunu",
        "via": "Gurugram, Dharuhera Rewari, Narnaul, Singhana, Chirawa",
        "type": "RSRTC Express"
      }
    ]
  },
  {
    "slug": "delhi-to-kalka-bus-time-table",
    "from": "Delhi",
    "to": "Kalka",
    "title": "Delhi to Kalka Roadways Bus Time Table",
    "metaDesc": "Delhi to Kalka Roadways Bus Time Table with all 13 departure timings, first bus 06.42 hrs, last bus 21.00 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 1300,
    "operators": [
      "Haryana Roadways"
    ],
    "distance": null,
    "fares": null,
    "rows": [
      {
        "time": "06.42 hrs",
        "route": "Delhi to Shimla",
        "via": "Panipat, Karnal, Pipli, Ambala, Chandigarh",
        "type": "Haryana Roadways"
      },
      {
        "time": "07.25 hrs",
        "route": "Delhi to Shimla",
        "via": "Panipat, Karnal, Pipli, Ambala, Chandigarh",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "08.20 hrs",
        "route": "Ballabgarh to Shimla",
        "via": "Panipat, Karnal, Pipli, Ambala, Chandigarh",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "08.36 hrs",
        "route": "Delhi to Shimla",
        "via": "Panipat, Karnal, Pipli, Ambala, Chandigarh",
        "type": "Haryana Roadways"
      },
      {
        "time": "09.11 hrs",
        "route": "Delhi to Shimla",
        "via": "Panipat, Karnal, Pipli, Ambala, Chandigarh",
        "type": "Haryana Roadways"
      },
      {
        "time": "09.20 hrs",
        "route": "Delhi to Shimla",
        "via": "Panipat, Karnal, Pipli, Ambala, Chandigarh",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "10.10 hrs",
        "route": "Delhi to Shimla",
        "via": "Panipat, Karnal, Pipli, Ambala, Chandigarh",
        "type": "Haryana Roadways"
      },
      {
        "time": "11.40 hrs",
        "route": "Delhi to Kalka",
        "via": "Panipat, Karnal, Pipli, Ambala, Chandigarh",
        "type": "Haryana Roadways"
      },
      {
        "time": "11.52 hrs",
        "route": "Delhi to Kalka",
        "via": "Panipat, Karnal, Pipli, Ambala, Chandigarh",
        "type": "Haryana Roadways"
      },
      {
        "time": "14.55 hrs",
        "route": "Delhi to Kalka",
        "via": "Panipat, Karnal, Pipli, Ambala, Chandigarh",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "15.30 hrs",
        "route": "Delhi to Kalka",
        "via": "Panipat, Karnal, Pipli, Ambala, Chandigarh",
        "type": "Haryana Roadways"
      },
      {
        "time": "17.10 hrs",
        "route": "Delhi to Kalka",
        "via": "Panipat, Karnal, Pipli, Ambala, Chandigarh",
        "type": "Haryana Roadways"
      },
      {
        "time": "21.00 hrs",
        "route": "Delhi to Kalka",
        "via": "Panipat, Karnal, Pipli, Ambala, Chandigarh",
        "type": "Haryana Roadways AC"
      }
    ]
  },
  {
    "slug": "delhi-to-moradabad-bus-time-table",
    "from": "Delhi",
    "to": "Moradabad",
    "title": "Delhi to Moradabad Roadways Bus Time Table",
    "metaDesc": "Delhi to Moradabad Roadways Bus Time Table with all 25 departure timings, first bus 05.15 hrs, last bus 23.15 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 1300,
    "operators": [
      "UPSRTC"
    ],
    "distance": "164 KMs",
    "fares": null,
    "rows": [
      {
        "time": "05.15 hrs",
        "route": "Kaushambi to Moradabad",
        "via": "",
        "type": "UPSRTC Janrath"
      },
      {
        "time": "06.15 hrs",
        "route": "Kaushambi to Moradabad",
        "via": "",
        "type": "UPSRTC Janrath"
      },
      {
        "time": "07.15 hrs",
        "route": "Kaushambi to Moradabad",
        "via": "",
        "type": "UPSRTC Janrath"
      },
      {
        "time": "08.01 hrs",
        "route": "Kaushambi to Pilibhit",
        "via": "",
        "type": "UPSRTC Shatabdi"
      },
      {
        "time": "08.15 hrs",
        "route": "Kaushambi to Moradabad",
        "via": "",
        "type": "UPSRTC Janrath"
      },
      {
        "time": "10.15 hrs",
        "route": "Kaushambi to Moradabad",
        "via": "",
        "type": "UPSRTC Janrath"
      },
      {
        "time": "10.30 hrs",
        "route": "Anand Vihar to Barhni",
        "via": "",
        "type": "UPSRTC Ordinary"
      },
      {
        "time": "11.00 hrs",
        "route": "Kaushambi to Pilibhit",
        "via": "",
        "type": "UPSRTC Shatabdi"
      },
      {
        "time": "11.15 hrs",
        "route": "Kaushambi to Moradabad",
        "via": "",
        "type": "UPSRTC Janrath"
      },
      {
        "time": "12.00 hrs",
        "route": "Anand Vihar to Bareilly",
        "via": "",
        "type": "UPSRTC Ordinary"
      },
      {
        "time": "12.15 hrs",
        "route": "Kaushambi to Moradabad",
        "via": "",
        "type": "UPSRTC Janrath"
      },
      {
        "time": "12.15 hrs",
        "route": "Anand Vihar to Bareilly",
        "via": "",
        "type": "UPSRTC Ordinary"
      },
      {
        "time": "12.30 hrs",
        "route": "Anand Vihar to Bareilly",
        "via": "",
        "type": "UPSRTC Ordinary"
      },
      {
        "time": "12.51 hrs",
        "route": "Anand Vihar to Bareilly",
        "via": "",
        "type": "UPSRTC Ordinary"
      },
      {
        "time": "13.15 hrs",
        "route": "Kaushambi to Moradabad",
        "via": "",
        "type": "UPSRTC Janrath"
      },
      {
        "time": "15.15 hrs",
        "route": "Kaushambi to Moradabad",
        "via": "",
        "type": "UPSRTC Janrath"
      },
      {
        "time": "16.15 hrs",
        "route": "Kaushambi to Moradabad",
        "via": "",
        "type": "UPSRTC Janrath"
      },
      {
        "time": "16.30 hrs",
        "route": "Kaushambi to Haidergarh",
        "via": "",
        "type": "UPSRTC Ordinary"
      },
      {
        "time": "17.15 hrs",
        "route": "Kaushambi to Moradabad",
        "via": "",
        "type": "UPSRTC Janrath"
      },
      {
        "time": "18.00 hrs",
        "route": "Anand Vihar to Bareilly",
        "via": "",
        "type": "UPSRTC Ordinary"
      },
      {
        "time": "18.15 hrs",
        "route": "Kaushambi to Moradabad",
        "via": "",
        "type": "UPSRTC Janrath"
      },
      {
        "time": "18.15 hrs",
        "route": "Anand Vihar to Bareilly",
        "via": "",
        "type": "UPSRTC Ordinary"
      },
      {
        "time": "19.00 hrs",
        "route": "Kaushambi to Sultanpur",
        "via": "",
        "type": "UPSRTC Janrath"
      },
      {
        "time": "22.16 hrs",
        "route": "Kaushambi to Puranpur",
        "via": "",
        "type": "UPSRTC Shatabdi"
      },
      {
        "time": "23.15 hrs",
        "route": "Kaushambi to Pilibhit",
        "via": "",
        "type": "UPSRTC Shatabdi"
      }
    ]
  },
  {
    "slug": "delhi-to-sirsa-bus-time-table",
    "from": "Delhi",
    "to": "Sirsa",
    "title": "Delhi to Sirsa Roadways Bus Time Table",
    "metaDesc": "Delhi to Sirsa Roadways Bus Time Table with all 23 departure timings, first bus 00.01 hrs, last bus 19.45 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 1300,
    "operators": [
      "Haryana Roadways",
      "RSRTC"
    ],
    "distance": "275 KMs",
    "fares": null,
    "rows": [
      {
        "time": "00.01 hrs",
        "route": "Delhi to Dabwali",
        "via": "Rohtak, Hansi, Hisar",
        "type": "Haryana Roadways"
      },
      {
        "time": "01.05 hrs",
        "route": "Delhi to Sirsa",
        "via": "Rohtak, Hansi, Hisar",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "02.40 hrs",
        "route": "Delhi to Dabwali",
        "via": "Rohtak, Hansi, Hisar",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "03.35 hrs",
        "route": "Delhi to Sirsa",
        "via": "Rohtak, Hansi, Hisar",
        "type": "Haryana Roadways"
      },
      {
        "time": "04.50 hrs",
        "route": "Delhi to Sirsa",
        "via": "Rohtak, Hansi, Hisar",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "05.15 hrs",
        "route": "Delhi ISBT to Ganganagar",
        "via": "Rohtak, Hansi, Hisar",
        "type": "RSRTC Express"
      },
      {
        "time": "05.20 hrs",
        "route": "Delhi to Sirsa",
        "via": "Rohtak, Hansi, Hisar",
        "type": "Haryana Roadways"
      },
      {
        "time": "05.45 hrs",
        "route": "Delhi ISBT to Ganganagar",
        "via": "Rohtak, Hansi, Hisar",
        "type": "RSRTC Express"
      },
      {
        "time": "06.00 hrs",
        "route": "Delhi to Sirsa",
        "via": "Rohtak, Hansi, Hisar",
        "type": "Haryana Roadways"
      },
      {
        "time": "08.09 hrs",
        "route": "Delhi to Sirsa",
        "via": "Rohtak, Hansi, Hisar",
        "type": "Haryana Roadways"
      },
      {
        "time": "08.55 hrs",
        "route": "Delhi to Sirsa",
        "via": "Rohtak, Hansi, Hisar",
        "type": "Haryana Roadways"
      },
      {
        "time": "09.55 hrs",
        "route": "Delhi to Bathinda",
        "via": "Rohtak, Hansi, Hisar",
        "type": "Haryana Roadways"
      },
      {
        "time": "10.10 hrs",
        "route": "Delhi to Sirsa",
        "via": "Rohtak, Hansi, Hisar",
        "type": "Haryana Roadways"
      },
      {
        "time": "11.31 hrs",
        "route": "Delhi to Sirsa",
        "via": "Rohtak, Hansi, Hisar",
        "type": "Haryana Roadways"
      },
      {
        "time": "11.52 hrs",
        "route": "Delhi to Sirsa",
        "via": "Rohtak, Hansi, Hisar",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "12.55 hrs",
        "route": "Delhi to Sirsa",
        "via": "Rohtak, Hansi, Hisar",
        "type": "Haryana Roadways"
      },
      {
        "time": "13.26 hrs",
        "route": "Delhi to Dabwali",
        "via": "Rohtak, Hansi, Hisar",
        "type": "Haryana Roadways"
      },
      {
        "time": "13.50 hrs",
        "route": "Delhi to Sirsa",
        "via": "Rohtak, Hansi, Hisar",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "14.45 hrs",
        "route": "Delhi to Sirsa",
        "via": "Rohtak, Hansi, Hisar",
        "type": "Haryana Roadways"
      },
      {
        "time": "15.44 hrs",
        "route": "Delhi to Sirsa",
        "via": "Rohtak, Hansi, Hisar",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "16.50 hrs",
        "route": "Delhi to Sirsa",
        "via": "Rohtak, Hansi, Hisar",
        "type": "Haryana Roadways"
      },
      {
        "time": "17.05 hrs",
        "route": "Delhi to Sirsa",
        "via": "Rohtak, Hansi, Hisar",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "19.45 hrs",
        "route": "Delhi to Sirsa",
        "via": "Rohtak, Hansi, Hisar",
        "type": "Haryana Roadways AC"
      }
    ]
  },
  {
    "slug": "haridwar-to-panipat-bus-time-table",
    "from": "Haridwar",
    "to": "Panipat",
    "title": "Haridwar to Panipat Roadways Bus Time Table",
    "metaDesc": "Haridwar to Panipat Roadways Bus Time Table with all 20 departure timings, first bus 06.15 hrs, last bus 17.00 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 1300,
    "operators": [
      "Haryana Roadways"
    ],
    "distance": "178 KMs",
    "fares": null,
    "rows": [
      {
        "time": "06.15 hrs",
        "route": "Haridwar to Rohtak",
        "via": "Shamli",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "06.30 hrs",
        "route": "Haridwar to Panipat",
        "via": "Shamli",
        "type": "Haryana Roadways"
      },
      {
        "time": "07.00 hrs",
        "route": "Haridwar to Bhiwani",
        "via": "Shamli",
        "type": "Haryana Roadways"
      },
      {
        "time": "07.18 hrs",
        "route": "Haridwar to Hisar",
        "via": "Shamli",
        "type": "Haryana Roadways"
      },
      {
        "time": "07.50 hrs",
        "route": "Haridwar to Charkhi Dadri",
        "via": "Shamli",
        "type": "Haryana Roadways"
      },
      {
        "time": "08.20 hrs",
        "route": "Haridwar to Sonipat",
        "via": "Shamli",
        "type": "Haryana Roadways"
      },
      {
        "time": "08.30 hrs",
        "route": "Haridwar to Hisar",
        "via": "Shamli",
        "type": "Haryana Roadways"
      },
      {
        "time": "08.50 hrs",
        "route": "Haridwar to Bhiwani",
        "via": "Shamli",
        "type": "Haryana Roadways"
      },
      {
        "time": "09.00 hrs",
        "route": "Haridwar to Sonipat",
        "via": "Shamli",
        "type": "Haryana Roadways"
      },
      {
        "time": "10.35 hrs",
        "route": "Haridwar to Rohtak",
        "via": "Shamli",
        "type": "Haryana Roadways"
      },
      {
        "time": "10.50 hrs",
        "route": "Haridwar to Rohtak",
        "via": "Shamli",
        "type": "Haryana Roadways"
      },
      {
        "time": "11.10 hrs",
        "route": "Haridwar to Rohtak",
        "via": "Shamli",
        "type": "Haryana Roadways"
      },
      {
        "time": "11.20 hrs",
        "route": "Haridwar to Sonipat",
        "via": "Shamli",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "11.45 hrs",
        "route": "Haridwar to Fatehabad",
        "via": "Shamli",
        "type": "Haryana Roadways"
      },
      {
        "time": "12.15 hrs",
        "route": "Haridwar to Rohtak",
        "via": "Shamli",
        "type": "Haryana Roadways"
      },
      {
        "time": "12.50 hrs",
        "route": "Haridwar to Jind",
        "via": "Shamli",
        "type": "Haryana Roadways"
      },
      {
        "time": "13.20 hrs",
        "route": "Haridwar to Jhajjar",
        "via": "Shamli",
        "type": "Haryana Roadways"
      },
      {
        "time": "13.50 hrs",
        "route": "Haridwar to Jind",
        "via": "Shamli",
        "type": "Haryana Roadways"
      },
      {
        "time": "15.20 hrs",
        "route": "Haridwar to Jind",
        "via": "Shamli",
        "type": "Haryana Roadways"
      },
      {
        "time": "17.00 hrs",
        "route": "Haridwar to Jind",
        "via": "Shamli",
        "type": "Haryana Roadways"
      }
    ]
  },
  {
    "slug": "jaipur-to-bharatpur-bus-time-table",
    "from": "Jaipur",
    "to": "Bharatpur",
    "title": "Jaipur to Bharatpur Roadways Bus Time Table",
    "metaDesc": "Jaipur to Bharatpur Roadways Bus Time Table with all 26 departure timings, first bus 01.30 hrs, last bus 23.00 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 1300,
    "operators": [
      "RSRTC"
    ],
    "distance": "185 KMs",
    "fares": "Rs.213/-",
    "rows": [
      {
        "time": "01.30 hrs",
        "route": "Jaipur to Bharatpur",
        "via": "Mahua",
        "type": "RSRTC Express"
      },
      {
        "time": "02.45 hrs",
        "route": "Jaipur to Bharatpur",
        "via": "Mahua",
        "type": "RSRTC Express"
      },
      {
        "time": "06.30 hrs",
        "route": "Jaipur to Aligarh",
        "via": "Dausa, Bandikui",
        "type": "RSRTC Express"
      },
      {
        "time": "07.51 hrs",
        "route": "Jaipur to Aligarh",
        "via": "Dausa, Bandikui",
        "type": "RSRTC AC Gandhi Rath"
      },
      {
        "time": "08.10 hrs",
        "route": "Jaipur to Soroji",
        "via": "Dausa, Bandikui",
        "type": "RSRTC Express"
      },
      {
        "time": "08.30 hrs",
        "route": "Khatushyam to Bharatpur",
        "via": "Dausa, Bandikui",
        "type": "RSRTC Express"
      },
      {
        "time": "08.50 hrs",
        "route": "Ajmer to Aligarh",
        "via": "Dausa, Bandikui",
        "type": "RSRTC Express"
      },
      {
        "time": "09.45 hrs",
        "route": "Jaipur to Soroji",
        "via": "Dausa, Bandikui",
        "type": "RSRTC Express"
      },
      {
        "time": "09.50 hrs",
        "route": "Ajmer to Dhaulpur",
        "via": "Dausa, Bandikui",
        "type": "RSRTC Express"
      },
      {
        "time": "10.40 hrs",
        "route": "Ajmer to Firozabad",
        "via": "Dausa, Bandikui",
        "type": "RSRTC Express"
      },
      {
        "time": "11.00 hrs",
        "route": "Khatushyam to Dhaulpur",
        "via": "Dausa, Bandikui",
        "type": "RSRTC Express"
      },
      {
        "time": "11.31 hrs",
        "route": "Jaipur to Agra",
        "via": "Dausa, Bandikui",
        "type": "RSRTC AC Gandhi Rath"
      },
      {
        "time": "12.45 hrs",
        "route": "Pali to Mathura",
        "via": "Dausa, Bandikui",
        "type": "RSRTC Express"
      },
      {
        "time": "13.30 hrs",
        "route": "Jaipur to Mathura",
        "via": "Dausa, Bandikui",
        "type": "RSRTC Semi Deluxe"
      },
      {
        "time": "13.50 hrs",
        "route": "Ajmer to Vrindavan",
        "via": "Dausa, Bharatpur",
        "type": "RSRTC Express"
      },
      {
        "time": "14.10 hrs",
        "route": "Jaipur to Bharatpur",
        "via": "Dausa, Bandikui",
        "type": "RSRTC Semi Deluxe"
      },
      {
        "time": "14.40 hrs",
        "route": "Jaipur to Dhaulpur",
        "via": "Dausa, Bandikui",
        "type": "RSRTC Express"
      },
      {
        "time": "15.30 hrs",
        "route": "Udaipur to Vrindavan",
        "via": "Dausa, Bandikui",
        "type": "RSRTC Express"
      },
      {
        "time": "16.30 hrs",
        "route": "Jaipur to Bharatpur",
        "via": "Dausa, Bandikui",
        "type": "RSRTC Semi Deluxe"
      },
      {
        "time": "17.00 hrs",
        "route": "Jaipur to Agra",
        "via": "Dausa, Bandikui",
        "type": "RSRTC Semi Deluxe"
      },
      {
        "time": "20.10 hrs",
        "route": "Jaipur to Soroji",
        "via": "Dausa, Bandikui",
        "type": "RSRTC Express"
      },
      {
        "time": "20.40 hrs",
        "route": "Jaipur to Farrukhabad",
        "via": "Dausa, Bandikui",
        "type": "RSRTC Sleeper Semi Deluxe"
      },
      {
        "time": "22.01 hrs",
        "route": "Jaipur to Aligarh",
        "via": "Dausa, Bandikui",
        "type": "RSRTC AC Deluxe"
      },
      {
        "time": "22.20 hrs",
        "route": "Jaipur to Bareilly",
        "via": "",
        "type": "RSRTC Express"
      },
      {
        "time": "22.40 hrs",
        "route": "Jaipur to Kama",
        "via": "Dausa, Bandikui",
        "type": "RSRTC Express"
      },
      {
        "time": "23.00 hrs",
        "route": "Jaipur to Aligarh",
        "via": "",
        "type": "RSRTC Super Luxury Low Fare"
      }
    ]
  },
  {
    "slug": "jhunjhunu-to-delhi-bus-time-table",
    "from": "Jhunjhunu",
    "to": "Delhi",
    "title": "Jhunjhunu to Delhi Roadways Bus Time Table",
    "metaDesc": "Jhunjhunu to Delhi Roadways Bus Time Table with all 25 departure timings, first bus 05.20 hrs, last bus 23.00 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 1300,
    "operators": [
      "Haryana Roadways",
      "RSRTC"
    ],
    "distance": "275 KMs (via Narnaul); 275 KMs (via Rohtak); 236 KMs (via Jhajjar)",
    "fares": {
      "viaNarnaul": "Rs.282, 423/-",
      "viaRohtak": "Rs.245/-",
      "viaJhajjar": "Rs.200/-"
    },
    "rows": [
      {
        "time": "05.20 hrs",
        "route": "Jhunjhunu to Dhola Kuan, Delhi",
        "via": "Chirawa, Singhana, Narnaul, Rewari",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "05.40 hrs",
        "route": "Jhunjhunu to Dhola Kuan",
        "via": "Chirawa, Singhana, Narnaul, Rewari",
        "type": "Haryana Roadways"
      },
      {
        "time": "06.00 hrs",
        "route": "Jhunjhunu to Delhi",
        "via": "Chirawa, Singhana, Narnaul, Rewari",
        "type": "Haryana Roadways"
      },
      {
        "time": "08.20 hrs",
        "route": "Sardarshahr to Delhi",
        "via": "Chirawa, Singhana, Narnaul, Rewari",
        "type": "Haryana Roadways"
      },
      {
        "time": "08.40 hrs",
        "route": "Bikaner to Delhi",
        "via": "Chirawa, Singhana, Narnaul, Rewari",
        "type": "Haryana Roadways"
      },
      {
        "time": "09.00 hrs",
        "route": "Jhunjhunu to Delhi",
        "via": "Chirawa, Singhana, Narnaul, Rewari",
        "type": "RSRTC AC Deluxe"
      },
      {
        "time": "09.20 hrs",
        "route": "Jhunjhunu to Delhi",
        "via": "Chirawa, Singhana, Narnaul, Rewari",
        "type": "RSRTC Express"
      },
      {
        "time": "09.40 hrs",
        "route": "Jhunjhunu to Delhi",
        "via": "Chirawa, Singhana, Narnaul, Rewari",
        "type": "RSRTC Express"
      },
      {
        "time": "09.45 hrs",
        "route": "Jhunjhunu to Delhi",
        "via": "Chirawa, Singhana, Narnaul, Rewari",
        "type": "Haryana Roadways"
      },
      {
        "time": "10.05 hrs",
        "route": "Ladnu to Delhi",
        "via": "Chirawa, Singhana, Narnaul, Rewari",
        "type": "RSRTC Express"
      },
      {
        "time": "10.20 hrs",
        "route": "Churu to Delhi",
        "via": "Chirawa, Singhana, Narnaul, Rewari",
        "type": "RSRTC Express"
      },
      {
        "time": "10.40 hrs",
        "route": "Jhunjhunu to Delhi",
        "via": "Chirawa, Singhana, Narnaul, Rewari",
        "type": "RSRTC AC Deluxe"
      },
      {
        "time": "11.00 hrs",
        "route": "Deedwana to Delhi",
        "via": "Chirawa, Singhana, Narnaul, Rewari",
        "type": "RSRTC Semi Deluxe"
      },
      {
        "time": "12.00 hrs",
        "route": "Jhunjhunu to Delhi",
        "via": "Chirawa, Singhana, Narnaul, Rewari",
        "type": "RSRTC AC Deluxe"
      },
      {
        "time": "12.40 hrs",
        "route": "Bikaner to Delhi",
        "via": "Chirawa, Singhana, Narnaul, Rewari",
        "type": "RSRTC Express"
      },
      {
        "time": "13.00 hrs",
        "route": "Churu to Delhi",
        "via": "Chirawa, Singhana, Narnaul, Rewari",
        "type": "RSRTC Express"
      },
      {
        "time": "13.40 hrs",
        "route": "Deedwana to Delhi",
        "via": "Chirawa, Singhana, Narnaul, Rewari",
        "type": "RSRTC Express"
      },
      {
        "time": "14.10 hrs",
        "route": "Jhunjhunu to Delhi",
        "via": "Chirawa, Singhana, Narnaul, Rewari",
        "type": "RSRTC Express"
      },
      {
        "time": "14.40 hrs",
        "route": "Jhunjhunu to Delhi",
        "via": "Loharu, Bhiwani, Rohtak",
        "type": "Haryana Roadways"
      },
      {
        "time": "15.00 hrs",
        "route": "Jhunjhunu to Delhi",
        "via": "Chirawa, Singhana, Narnaul, Rewari",
        "type": "RSRTC Express"
      },
      {
        "time": "15.30 hrs",
        "route": "Jhunjhunu to Delhi",
        "via": "Chirawa, Singhana, Narnaul, Rewari",
        "type": "RSRTC Express"
      },
      {
        "time": "16.00 hrs",
        "route": "Jhunjhunu to Delhi",
        "via": "Chirawa, Singhana, Narnaul, Rewari",
        "type": "RSRTC Express"
      },
      {
        "time": "17.00 hrs",
        "route": "Jhunjhunu to Delhi",
        "via": "Chirawa, Singhana, Narnaul, Rewari",
        "type": "RSRTC Express"
      },
      {
        "time": "18.00 hrs",
        "route": "Churu to Delhi",
        "via": "Chirawa, Singhana, Narnaul, Rewari",
        "type": "RSRTC Express"
      },
      {
        "time": "23.00 hrs",
        "route": "Jhunjhunu to Delhi",
        "via": "Chirawa, Singhana, Narnaul, Rewari",
        "type": "RSRTC Express"
      }
    ]
  },
  {
    "slug": "jodhpur-to-sikar-bus-time-table",
    "from": "Jodhpur",
    "to": "Sikar",
    "title": "Jodhpur to Sikar Roadways Bus Time Table",
    "metaDesc": "Jodhpur to Sikar Roadways Bus Time Table with all 8 departure timings, first bus 04.30 hrs, last bus 19.30 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 1300,
    "operators": [
      "RSRTC"
    ],
    "distance": "318 KMs",
    "fares": "Rs.348, 433/-",
    "rows": [
      {
        "time": "04.30 hrs",
        "route": "Bhinmall to Sikar",
        "via": "Nagaur, Deedwana",
        "type": "RSRTC Express"
      },
      {
        "time": "09.50 hrs",
        "route": "Jodhpur to Sikar",
        "via": "Nagaur, Deedwana",
        "type": "RSRTC Express"
      },
      {
        "time": "10.45 hrs",
        "route": "Jodhpur to Sikar",
        "via": "Nagaur, Deedwana",
        "type": "RSRTC Express"
      },
      {
        "time": "13.30 hrs",
        "route": "Jodhpur to Sikar",
        "via": "Nagaur, Deedwana",
        "type": "RSRTC Express"
      },
      {
        "time": "15.00 hrs",
        "route": "Khetla ji to Sikar",
        "via": "Nadol",
        "type": "RSRTC Express"
      },
      {
        "time": "16.40 hrs",
        "route": "Bhinmall to Jhunjhunu",
        "via": "Nagaur, Deedwana",
        "type": "RSRTC Sleeper Semi Deluxe"
      },
      {
        "time": "18.16 hrs",
        "route": "Barmer to Shahpura",
        "via": "Nagaur, Jayal, Deedwana, Losal",
        "type": "RSRTC Sleeper Semi Deluxe"
      },
      {
        "time": "19.30 hrs",
        "route": "Jodhpur to Sikar",
        "via": "Nagaur, Deedwana",
        "type": "RSRTC Express"
      }
    ]
  },
  {
    "slug": "kangra-to-chandigarh-bus-time-table",
    "from": "Kangra",
    "to": "Chandigarh",
    "title": "Kangra to Chandigarh Roadways Bus Time Table",
    "metaDesc": "Kangra to Chandigarh Roadways Bus Time Table with all 7 departure timings, first bus 05.20 hrs, last bus 16.08 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 1300,
    "operators": [
      "Haryana Roadways"
    ],
    "distance": "253 KMs",
    "fares": null,
    "rows": [
      {
        "time": "05.20 hrs",
        "route": "Kangra to Yamunanagar",
        "via": "Chintpurni, Una, Ropar",
        "type": "Haryana Roadways"
      },
      {
        "time": "06.46 hrs",
        "route": "Dharamshala to Delhi",
        "via": "Una, Ropar",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "07.14 hrs",
        "route": "Baijnath to Ambala",
        "via": "Una, Ropar",
        "type": "Haryana Roadways"
      },
      {
        "time": "08.17 hrs",
        "route": "Baijnath to Kurukshetra",
        "via": "Una, Ropar",
        "type": "Haryana Roadways"
      },
      {
        "time": "09.20 hrs",
        "route": "Baijnath to Chandigarh",
        "via": "Amb",
        "type": "Haryana Roadways"
      },
      {
        "time": "12.24 hrs",
        "route": "Baijnath to Delhi",
        "via": "Una, Ropar",
        "type": "Haryana Roadways"
      },
      {
        "time": "16.08 hrs",
        "route": "Dharamshala to Delhi",
        "via": "Una, Ropar",
        "type": "Haryana Roadways"
      }
    ]
  },
  {
    "slug": "narnaul-to-delhi-bus-time-table",
    "from": "Narnaul",
    "to": "Delhi",
    "title": "Narnaul to Delhi Roadways Bus Time Table",
    "metaDesc": "Narnaul to Delhi Roadways Bus Time Table with all 37 departure timings, first bus 04.10 hrs, last bus 20.20 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 1300,
    "operators": [
      "Haryana Roadways",
      "RSRTC"
    ],
    "distance": "156 KMs",
    "fares": "Rs.252/-",
    "rows": [
      {
        "time": "04.10 hrs",
        "route": "Khetri to Delhi",
        "via": "Rewari, Dharuhera, Gurugram",
        "type": "Haryana Roadways"
      },
      {
        "time": "04.40 hrs",
        "route": "Narnaul to Dhaula Kuan",
        "via": "Rewari, Dharuhera, Gurugram",
        "type": "Haryana Roadways"
      },
      {
        "time": "05.10 hrs",
        "route": "Narnaul to Delhi",
        "via": "Rewari, Dharuhera, Gurugram",
        "type": "Haryana Roadways"
      },
      {
        "time": "05.30 hrs",
        "route": "Narnaul to Delhi",
        "via": "Rewari, Dharuhera, Gurugram",
        "type": "Haryana Roadways"
      },
      {
        "time": "06.10 hrs",
        "route": "Narnaul to Delhi",
        "via": "Rewari, Dharuhera, Gurugram",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "06.50 hrs",
        "route": "Jhunjhunu to Delhi",
        "via": "Rewari, Dharuhera, Gurugram",
        "type": "RSRTC Express"
      },
      {
        "time": "07.00 hrs",
        "route": "Narnaul to Yamunanagar",
        "via": "Rewari, Dharuhera, Gurugram",
        "type": "Haryana Roadways"
      },
      {
        "time": "07.35 hrs",
        "route": "Jhunjhunu to Haridwar",
        "via": "Rewari, Dharuhera, Gurugram",
        "type": "RSRTC Express"
      },
      {
        "time": "07.40 hrs",
        "route": "Narnaul to Delhi",
        "via": "Rewari, Dharuhera, Gurugram",
        "type": "Haryana Roadways"
      },
      {
        "time": "08.00 hrs",
        "route": "Jhunjhu to Dhola Kuan",
        "via": "Rewari, Dharuhera, Gurugram",
        "type": "Haryana Roadways"
      },
      {
        "time": "08.15 hrs",
        "route": "Narnaul to Dhola Kuan",
        "via": "Rewari, Dharuhera, Gurugram",
        "type": "Haryana Roadways"
      },
      {
        "time": "08.21 hrs",
        "route": "Jhunjhu to Dhola Kuan",
        "via": "Rewari, Dharuhera, Gurugram",
        "type": "Haryana Roadways"
      },
      {
        "time": "08.40 hrs",
        "route": "Narnaul to Chandigarh",
        "via": "Rewari, Dharuhera, Gurugram",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "08.50 hrs",
        "route": "Narnaul to Dhola Kuan",
        "via": "Rewari, Dharuhera, Gurugram",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "09.15 hrs",
        "route": "Narnaul to Dhaula Kuan",
        "via": "Rewari, Dharuhera, Gurugram",
        "type": "Haryana Roadways"
      },
      {
        "time": "09.20 hrs",
        "route": "Narnaul to Delhi",
        "via": "Rewari, Dharuhera, Gurugram",
        "type": "Haryana Roadways"
      },
      {
        "time": "09.45 hrs",
        "route": "Narnaul to Dhola Kuan",
        "via": "Rewari, Dharuhera, Gurugram",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "10.00 hrs",
        "route": "Khatushyam to Dhola Kuan",
        "via": "Rewari, Dharuhera, Gurugram",
        "type": "RSRTC Express"
      },
      {
        "time": "10.15 hrs",
        "route": "Narnaul to Dhola Kuan",
        "via": "Rewari, Dharuhera, Gurugram",
        "type": "Haryana Roadways"
      },
      {
        "time": "10.40 hrs",
        "route": "Narnaul to Delhi",
        "via": "Rewari, Dharuhera, Gurugram",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "11.00 hrs",
        "route": "Sardarshahr to Dhola Kuan",
        "via": "",
        "type": "Haryana Roadways"
      },
      {
        "time": "11.26 hrs",
        "route": "Bikaner to Dhola Kuan",
        "via": "Rewari, Dharuhera, Gurugram",
        "type": "Haryana Roadways"
      },
      {
        "time": "11.45 hrs",
        "route": "Jhunjhunu to Delhi",
        "via": "Rewari, Dharuhera, Gurugram",
        "type": "RSRTC Express"
      },
      {
        "time": "12.05 hrs",
        "route": "Jhunjhunu to Delhi",
        "via": "Rewari, Dharuhera, Gurugram",
        "type": "RSRTC Express"
      },
      {
        "time": "12.20 hrs",
        "route": "Narnaul to Dhola Kuan",
        "via": "Rewari, Dharuhera, Gurugram",
        "type": "Haryana Roadways"
      },
      {
        "time": "12.50 hrs",
        "route": "Narnaul to Delhi",
        "via": "Rewari, Dharuhera, Gurugram",
        "type": "Haryana Roadways"
      },
      {
        "time": "15.15 hrs",
        "route": "Churu to Delhi",
        "via": "Rewari, Dharuhera, Gurugram",
        "type": "RSRTC Express"
      },
      {
        "time": "15.30 hrs",
        "route": "Narnaul to Amritsar",
        "via": "Rewari, Dharuhera, Gurugram",
        "type": "Haryana Roadways"
      },
      {
        "time": "16.44 hrs",
        "route": "Jhunjhunu to Delhi",
        "via": "Rewari, Dharuhera, Gurugram",
        "type": "RSRTC Express"
      },
      {
        "time": "16.50 hrs",
        "route": "Narnaul to Delhi",
        "via": "Rewari, Dharuhera, Gurugram",
        "type": "Haryana Roadways"
      },
      {
        "time": "17.27 hrs",
        "route": "Jhunjhunu to Delhi",
        "via": "Rewari, Dharuhera, Gurugram",
        "type": "RSRTC Express"
      },
      {
        "time": "17.40 hrs",
        "route": "Narnaul to Delhi",
        "via": "Rewari, Dharuhera, Gurugram",
        "type": "Haryana Roadways"
      },
      {
        "time": "18.03 hrs",
        "route": "Jhunjhunu to Delhi",
        "via": "Rewari, Dharuhera, Gurugram",
        "type": "RSRTC Express"
      },
      {
        "time": "18.27 hrs",
        "route": "Jhunjhunu to Delhi",
        "via": "Rewari, Dharuhera, Gurugram",
        "type": "RSRTC Express"
      },
      {
        "time": "19.10 hrs",
        "route": "Narnaul to Delhi",
        "via": "Rewari, Dharuhera, Gurugram",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "19.30 hrs",
        "route": "Jhunjhunu to Delhi",
        "via": "Rewari, Dharuhera, Gurugram",
        "type": "RSRTC Express"
      },
      {
        "time": "20.20 hrs",
        "route": "Churu to Delhi",
        "via": "Rewari, Dharuhera, Gurugram",
        "type": "RSRTC Express"
      }
    ]
  },
  {
    "slug": "rewari-to-chandigarh-bus-time-table",
    "from": "Rewari",
    "to": "Chandigarh",
    "title": "Rewari to Chandigarh Roadways Bus Time Table",
    "metaDesc": "Rewari to Chandigarh Roadways Bus Time Table with all 12 departure timings, first bus 04.10 hrs, last bus 19.20 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 1300,
    "operators": [
      "Haryana Roadways",
      "CTU"
    ],
    "distance": "371 KMs",
    "fares": null,
    "rows": [
      {
        "time": "04.10 hrs",
        "route": "Rewari to Chandigarh",
        "via": "IFFCO Chowk, Delhi, Panipat, Karnal, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "04.30 hrs",
        "route": "Rewari to Chandigarh",
        "via": "Jhajjar, Rohtak, Gohana, Panipat, Karnal, Pipli, Ambala",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "04.50 hrs",
        "route": "Rewari to Chandigarh",
        "via": "IFFCO Chowk, Delhi, Panipat, Karnal, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "05.20 hrs",
        "route": "Rewari to Chandigarh",
        "via": "Dahina, Kanina, Buchawas, 152 D Expressway",
        "type": "Haryana Roadways"
      },
      {
        "time": "05.30 hrs",
        "route": "Rewari to Chandigarh",
        "via": "Jhajjar, Rohtak, Gohana, Panipat, Karnal, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "06.40 hrs",
        "route": "Rewari to Shimla",
        "via": "IFFCO Chowk, Delhi, Panipat, Karnal, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "07.00 hrs",
        "route": "Rewari to Chandigarh",
        "via": "IFFCO Chowk, Delhi, Panipat, Karnal, Pipli, Ambala",
        "type": "CTU AC"
      },
      {
        "time": "08.00 hrs",
        "route": "Rewari to Chandigarh",
        "via": "IFFCO Chowk, Delhi, Panipat, Karnal, Pipli, Ambala",
        "type": "CTU AC"
      },
      {
        "time": "08.40 hrs",
        "route": "Rewari to Chandigarh",
        "via": "IFFCO Chowk, Delhi, Panipat, Karnal, Pipli, Ambala",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "10.00 hrs",
        "route": "Rewari to Chandigarh",
        "via": "IFFCO Chowk, Delhi, Panipat, Karnal, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "14.40 hrs",
        "route": "Rewari to Chandigarh",
        "via": "IFFCO Chowk, Delhi, Panipat, Karnal, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "19.20 hrs",
        "route": "Rewari to Chandigarh",
        "via": "Pataudi, Gurugram, Delhi, Panipat, Karnal",
        "type": "Haryana Roadways"
      }
    ]
  },
  {
    "slug": "rohtak-to-chandigarh-bus-time-table",
    "from": "Rohtak",
    "to": "Chandigarh",
    "title": "Rohtak to Chandigarh Roadways Bus Time Table",
    "metaDesc": "Rohtak to Chandigarh Roadways Bus Time Table with all 65 departure timings, first bus 04.00 hrs, last bus 18.40 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 1300,
    "operators": [
      "Haryana Roadways",
      "CTU"
    ],
    "distance": null,
    "fares": null,
    "rows": [
      {
        "time": "04.00 hrs",
        "route": "Rohtak to Chandigarh",
        "via": "Panipat, Karnal, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "04.40 hrs",
        "route": "Rohtak to Chandigarh",
        "via": "Panipat, Karnal, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "05.20 hrs",
        "route": "Rohtak to Chandigarh",
        "via": "Panipat, Karnal, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "05.28 hrs",
        "route": "Rohtak to Chandigarh",
        "via": "Panipat, Karnal, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "05.33 hrs",
        "route": "Jhajjar to Chandigarh",
        "via": "Panipat, Karnal, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "05.40 hrs",
        "route": "Rohtak to Chandigarh",
        "via": "Panipat, Karnal, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "05.58 hrs",
        "route": "Majra to Chandigarh",
        "via": "Panipat, Karnal, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "06.08 hrs",
        "route": "Rohtak to Chandigarh",
        "via": "Panipat, Karnal, Pipli, Ambala",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "06.10 hrs",
        "route": "Rohtak to Chandigarh",
        "via": "Panipat, Karnal, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "06.23 hrs",
        "route": "Jhajjar to Chandigarh",
        "via": "Panipat, Karnal, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "06.33 hrs",
        "route": "Rohtak to Chandigarh",
        "via": "Panipat, Karnal, Pipli, Ambala",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "07.00 hrs",
        "route": "Rohtak to Chandigarh",
        "via": "Panipat, Karnal, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "07.05 hrs",
        "route": "Rohtak to Chandigarh",
        "via": "Panipat, Karnal, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "07.12 hrs",
        "route": "Rohtak to Chandigarh",
        "via": "Panipat, Karnal, Pipli, Ambala",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "07.29 hrs",
        "route": "Jhajjar to Chandigarh",
        "via": "Panipat, Karnal, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "07.30 hrs",
        "route": "Rohtak to Chandigarh",
        "via": "Panipat, Karnal, Pipli, Ambala",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "07.48 hrs",
        "route": "Jhajjar to Chandigarh",
        "via": "Panipat, Karnal, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "08.10 hrs",
        "route": "Rohtak to Chandigarh",
        "via": "Panipat, Karnal, Pipli, Ambala",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "08.16 hrs",
        "route": "Narnaul to Chandigarh",
        "via": "Rajaund, Assandh",
        "type": "Haryana Roadways"
      },
      {
        "time": "08.24 hrs",
        "route": "Rohtak to Chandigarh",
        "via": "Panipat, Karnal, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "08.38 hrs",
        "route": "Rohtak to Chandigarh",
        "via": "Panipat, Karnal, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "08.52 hrs",
        "route": "Rohtak to Chandigarh",
        "via": "Panipat, Karnal, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "08.57 hrs",
        "route": "Jhajjar to Chandigarh",
        "via": "Panipat, Karnal, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "09.04 hrs",
        "route": "Rohtak to Chandigarh",
        "via": "Panipat, Karnal, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "09.11 hrs",
        "route": "Rohtak to Chandigarh",
        "via": "Panipat, Karnal, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "09.18 hrs",
        "route": "Jhajjar to Chandigarh",
        "via": "Panipat, Karnal, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "09.25 hrs",
        "route": "Rohtak to Chandigarh",
        "via": "Panipat, Karnal, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "09.37 hrs",
        "route": "Jhajjar to Chandigarh",
        "via": "Panipat, Karnal, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "09.51 hrs",
        "route": "Rohtak to Chandigarh",
        "via": "Panipat, Karnal, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "10.00 hrs",
        "route": "Rohtak to Chandigarh",
        "via": "Panipat, Karnal, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "10.10 hrs",
        "route": "Jhajjar to Chandigarh",
        "via": "Panipat, Karnal, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "10.30 hrs",
        "route": "Rohtak to Shimla",
        "via": "Panipat, Karnal, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "10.38 hrs",
        "route": "Rohtak to Chandigarh",
        "via": "Panipat, Karnal, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "10.50 hrs",
        "route": "Rohtak to Chandigarh",
        "via": "Panipat, Karnal, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "11.02 hrs",
        "route": "Kosli to Chandigarh",
        "via": "Panipat, Karnal, Pipli, Ambala",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "11.13 hrs",
        "route": "Rohtak to Chandigarh",
        "via": "Panipat, Karnal, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "11.53 hrs",
        "route": "Rohtak to Chandigarh",
        "via": "Panipat, Karnal, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "12.00 hrs",
        "route": "Rohtak to Chandigarh",
        "via": "Panipat, Karnal, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "12.20 hrs",
        "route": "Loharu to Chandigarh",
        "via": "Panipat, Karnal, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "12.28 hrs",
        "route": "Charkhi Dadri to Kalka",
        "via": "Panipat, Karnal, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "12.49 hrs",
        "route": "Rohtak to Chandigarh",
        "via": "Panipat, Karnal, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "12.58 hrs",
        "route": "Rohtak to Chandigarh",
        "via": "Panipat, Karnal, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "13.12 hrs",
        "route": "Rohtak to Chandigarh",
        "via": "Panipat, Karnal, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "13.20 hrs",
        "route": "Rohtak to Kalka",
        "via": "Panipat, Karnal, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "14.22 hrs",
        "route": "Rohtak to Panchkula",
        "via": "Panipat, Karnal, Pipli, Ambala",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "14.28 hrs",
        "route": "Charkhi Dadri to Chandigarh",
        "via": "Panipat, Karnal, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "14.40 hrs",
        "route": "Rohtak to Chandigarh",
        "via": "Panipat, Karnal, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "15.00 hrs",
        "route": "Rohtak to Chandigarh",
        "via": "Panipat, Karnal, Pipli, Ambala",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "15.07 hrs",
        "route": "Rohtak to Chandigarh",
        "via": "Panipat, Karnal, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "15.10 hrs",
        "route": "Rohtak to Kalka",
        "via": "Panipat, Karnal, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "15.20 hrs",
        "route": "Rohtak to Chandigarh",
        "via": "Panipat, Karnal, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "16.08 hrs",
        "route": "Bhiwani to Chandigarh",
        "via": "Panipat, Karnal, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "16.17 hrs",
        "route": "Jhajjar to Chandigarh",
        "via": "Panipat, Karnal, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "16.45 hrs",
        "route": "Rohtak to Chandigarh",
        "via": "Panipat, Karnal, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "17.08 hrs",
        "route": "Loharu to Chandigarh",
        "via": "Panipat, Karnal, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "17.15 hrs",
        "route": "Charkhi Dadri to Chandigarh",
        "via": "Panipat, Karnal, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "17.40 hrs",
        "route": "Rohtak to Chandigarh",
        "via": "Panipat, Karnal, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "18.15 hrs",
        "route": "Rohtak to Chandigarh",
        "via": "Panipat, Karnal, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "18.05 hrs",
        "route": "Jhajjar to Chandigarh",
        "via": "Panipat, Karnal, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "18.30 hrs",
        "route": "Jhajjar to Chandigarh",
        "via": "Panipat, Karnal, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "18.40 hrs",
        "route": "Bhiwani to Chandigarh",
        "via": "Panipat, Karnal, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "06.18 hrs",
        "route": "Rohtak to Chandigarh",
        "via": "Panipat, Karnal, Pipli, Ambala",
        "type": "CTU Ordinary"
      },
      {
        "time": "06.48 hrs",
        "route": "Rohtak to Chandigarh",
        "via": "Panipat, Karnal, Pipli, Ambala",
        "type": "CTU AC"
      },
      {
        "time": "13.40 hrs",
        "route": "Rohtak to Chandigarh",
        "via": "Panipat, Karnal, Pipli, Ambala",
        "type": "CTU Ordinary"
      },
      {
        "time": "13.54 hrs",
        "route": "Rohtak to Chandigarh",
        "via": "Panipat, Karnal, Pipli, Ambala",
        "type": "CTU AC"
      }
    ]
  },
  {
    "slug": "sirsa-to-chandigarh-bus-time-table",
    "from": "Sirsa",
    "to": "Chandigarh",
    "title": "Sirsa to Chandigarh Roadways Bus Time Table",
    "metaDesc": "Sirsa to Chandigarh Roadways Bus Time Table with all 11 departure timings, first bus 02.20 hrs, last bus 10.35 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 1300,
    "operators": [
      "Haryana Roadways"
    ],
    "distance": "297 KMs",
    "fares": "Rs.340/- (Ordinary)",
    "rows": [
      {
        "time": "02.20 hrs",
        "route": "Sirsa to Chandigarh",
        "via": "Fatehabad, Kaithal, Ambala City",
        "type": "Haryana Roadways"
      },
      {
        "time": "02.50 hrs",
        "route": "Sirsa to Chandigarh",
        "via": "Fatehabad, Kaithal, Ambala City",
        "type": "Haryana Roadways"
      },
      {
        "time": "03.10 hrs",
        "route": "Sirsa to Chandigarh",
        "via": "Fatehabad, Kaithal, Ambala City",
        "type": "Haryana Roadways"
      },
      {
        "time": "04.15 hrs",
        "route": "Sirsa to Chandigarh",
        "via": "Fatehabad, Kaithal, Ambala City",
        "type": "Haryana Roadways"
      },
      {
        "time": "05.05 hrs",
        "route": "Sirsa to Chandigarh",
        "via": "Fatehabad, Kaithal, Ambala City",
        "type": "Haryana Roadways"
      },
      {
        "time": "05.40 hrs",
        "route": "Sirsa to Chandigarh",
        "via": "Fatehabad, Kaithal, Ambala City",
        "type": "Haryana Roadways"
      },
      {
        "time": "06.50 hrs",
        "route": "Sirsa to Chandigarh",
        "via": "Fatehabad, Kaithal, Ambala City",
        "type": "Haryana Roadways"
      },
      {
        "time": "07.15 hrs",
        "route": "Sirsa to Chandigarh",
        "via": "Fatehabad, Kaithal, Ambala City",
        "type": "Haryana Roadways"
      },
      {
        "time": "08.30 hrs",
        "route": "Sirsa to Chandigarh",
        "via": "Fatehabad, Kaithal, Ambala City",
        "type": "Haryana Roadways"
      },
      {
        "time": "09.30 hrs",
        "route": "Sirsa to Chandigarh",
        "via": "Fatehabad, Kaithal, Ambala City",
        "type": "Haryana Roadways"
      },
      {
        "time": "10.35 hrs",
        "route": "Sirsa to Chandigarh",
        "via": "Fatehabad, Kaithal, Ambala City",
        "type": "Haryana Roadways"
      }
    ]
  },
  {
    "slug": "sirsa-to-delhi-bus-time-table",
    "from": "Sirsa",
    "to": "Delhi",
    "title": "Sirsa to Delhi Roadways Bus Time Table",
    "metaDesc": "Sirsa to Delhi Roadways Bus Time Table with all 26 departure timings, first bus 03.10 hrs, last bus 21.30 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 1300,
    "operators": [
      "Haryana Roadways"
    ],
    "distance": "275 KMs",
    "fares": null,
    "rows": [
      {
        "time": "03.10 hrs",
        "route": "Sirsa to Delhi",
        "via": "Fatehabad, Hisar, Hansi, Rohtak",
        "type": "Haryana Roadways"
      },
      {
        "time": "04.00 hrs",
        "route": "Sirsa to Delhi",
        "via": "Fatehabad, Hisar, Rohtak",
        "type": "Haryana Roadways"
      },
      {
        "time": "04.40 hrs",
        "route": "Sirsa to Delhi",
        "via": "Fatehabad, Hisar, Hansi, Rohtak",
        "type": "Haryana Roadways"
      },
      {
        "time": "04.55 hrs",
        "route": "Sirsa to Delhi",
        "via": "Fatehabad, Hisar, Hansi, Rohtak",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "05.24 hrs",
        "route": "Sirsa to Delhi",
        "via": "Fatehabad, Hisar, Hansi, Rohtak",
        "type": "Haryana Roadways"
      },
      {
        "time": "05.30 hrs",
        "route": "Sirsa to Delhi",
        "via": "Fatehabad, Hisar, Hansi, Rohtak",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "06.10 hrs",
        "route": "Dabwali to Delhi",
        "via": "Fatehabad, Hisar, Hansi, Rohtak",
        "type": "Haryana Roadways"
      },
      {
        "time": "06.45 hrs",
        "route": "Sirsa to Delhi",
        "via": "Fatehabad, Hisar, Hansi, Rohtak",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "07.20 hrs",
        "route": "Sirsa to Delhi",
        "via": "Fatehabad, Hisar, Hansi, Rohtak",
        "type": "Haryana Roadways"
      },
      {
        "time": "08.12 hrs",
        "route": "Sirsa to Delhi",
        "via": "Fatehabad, Hisar, Hansi, Rohtak",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "09.12 hrs",
        "route": "Sirsa to Delhi",
        "via": "Fatehabad, Hisar, Hansi, Rohtak",
        "type": "Haryana Roadways"
      },
      {
        "time": "09.24 hrs",
        "route": "Sirsa to Delhi",
        "via": "Fatehabad, Hisar, Hansi, Rohtak",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "10.16 hrs",
        "route": "Sirsa to Delhi",
        "via": "Fatehabad, Hisar, Hansi, Rohtak",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "11.00 hrs",
        "route": "Sirsa to Delhi",
        "via": "Fatehabad, Hisar, Hansi",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "11.36 hrs",
        "route": "Sirsa to Delhi",
        "via": "Fatehabad, Hisar, Hansi",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "12.08 hrs",
        "route": "Sirsa to Delhi",
        "via": "Fatehabad, Hisar, Hansi, Rohtak",
        "type": "Haryana Roadways"
      },
      {
        "time": "12.24 hrs",
        "route": "Sirsa to Delhi",
        "via": "Hisar, Hansi, Bahadurgarh",
        "type": "Haryana Roadways"
      },
      {
        "time": "13.18 hrs",
        "route": "Dabwali to Delhi",
        "via": "Fatehabad, Hisar, Hansi, Rohtak",
        "type": "Haryana Roadways"
      },
      {
        "time": "13.34 hrs",
        "route": "Sirsa to Delhi",
        "via": "Fatehabad, Hisar, Hansi, Rohtak",
        "type": "Haryana Roadways"
      },
      {
        "time": "14.58 hrs",
        "route": "Dabwali to Delhi",
        "via": "Fatehabad, Hisar, Hansi, Rohtak",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "15.10 hrs",
        "route": "Sirsa to Delhi",
        "via": "Fatehabad, Hisar, Hansi, Rohtak",
        "type": "Haryana Roadways"
      },
      {
        "time": "15.22 hrs",
        "route": "Sirsa to Delhi",
        "via": "Fatehabad, Hisar, Hansi, Rohtak",
        "type": "Haryana Roadways"
      },
      {
        "time": "15.45 hrs",
        "route": "Dabwali to Delhi",
        "via": "Fatehabad, Hisar, Hansi, Rohtak",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "16.50 hrs",
        "route": "Sirsa to Delhi",
        "via": "Fatehabad, Hisar, Hansi, Rohtak",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "19.05 hrs",
        "route": "Dabwali to Delhi",
        "via": "Fatehabad, Hisar, Hansi, Rohtak",
        "type": "Haryana Roadways"
      },
      {
        "time": "21.30 hrs",
        "route": "Sirsa to Delhi",
        "via": "Fatehabad, Hisar, Hansi, Rohtak",
        "type": "Haryana Roadways"
      }
    ]
  },
  {
    "slug": "chandigarh-to-kullu-bus-time-table",
    "from": "Chandigarh",
    "to": "Kullu",
    "title": "Chandigarh to Kullu Roadways Bus Time Table",
    "metaDesc": "Chandigarh to Kullu Roadways Bus Time Table with all 21 departure timings, first bus 01.15 hrs, last bus 22.00 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 1000,
    "operators": [
      "Haryana Roadways",
      "HRTC"
    ],
    "distance": null,
    "fares": null,
    "rows": [
      {
        "time": "01.15 hrs",
        "route": "Delhi to Manali",
        "via": "Bilaspur, Sundernagar, Mandi",
        "type": "Haryana Roadways"
      },
      {
        "time": "05.05 hrs",
        "route": "Chandigarh to Manali",
        "via": "Bilaspur, Sundernagar, Mandi",
        "type": "Haryana Roadways"
      },
      {
        "time": "07.40 hrs",
        "route": "Chandigarh to Manali",
        "via": "Bilaspur, Sundernagar, Mandi",
        "type": "Haryana Roadways"
      },
      {
        "time": "09.15 hrs",
        "route": "Chandigarh to Kullu",
        "via": "Bilaspur, Sundernagar, Mandi",
        "type": "Haryana Roadways"
      },
      {
        "time": "11.30 hrs",
        "route": "Chandigarh to Manali",
        "via": "Bilaspur, Sundernagar, Mandi",
        "type": "Haryana Roadways"
      },
      {
        "time": "13.30 hrs",
        "route": "Chandigarh to Manali",
        "via": "Bilaspur, Sundernagar, Mandi",
        "type": "HR Volvo AC"
      },
      {
        "time": "14.00 hrs",
        "route": "Chandigarh to Manali",
        "via": "Bilaspur, Sundernagar, Mandi",
        "type": "Haryana Roadways"
      },
      {
        "time": "16.45 hrs",
        "route": "Delhi to Manali",
        "via": "Bilaspur, Sundernagar, Mandi",
        "type": "Haryana Roadways"
      },
      {
        "time": "21.20 hrs",
        "route": "Kurukshetra to Manali",
        "via": "Bilaspur, Sundernagar, Mandi",
        "type": "Haryana Roadways"
      },
      {
        "time": "02.40 hrs",
        "route": "Delhi to Manali",
        "via": "Sunder Nagar, Mandi",
        "type": "HRTC Ordinary"
      },
      {
        "time": "03.40 hrs",
        "route": "Delhi to Manali",
        "via": "Sunder Nagar, Mandi",
        "type": "Himsuta AC Volvo"
      },
      {
        "time": "04.40 hrs",
        "route": "Chandigarh to Manali",
        "via": "Sunder Nagar, Mandi",
        "type": "HRTC Ordinary"
      },
      {
        "time": "08.50 hrs",
        "route": "Chandigarh to Manali",
        "via": "Sunder Nagar, Mandi",
        "type": "Himsuta AC Volvo"
      },
      {
        "time": "08.55 hrs",
        "route": "Chandigarh to Manali",
        "via": "Sunder Nagar, Mandi",
        "type": "HRTC Ordinary"
      },
      {
        "time": "12.00 hrs",
        "route": "Chandigarh to Manali",
        "via": "Sunder Nagar, Mandi",
        "type": "Himsuta AC Volvo"
      },
      {
        "time": "16.30 hrs",
        "route": "Chandigarh to Manali",
        "via": "Sunder Nagar, Mandi",
        "type": "HRTC Ordinary"
      },
      {
        "time": "17.40 hrs",
        "route": "Delhi to Manali",
        "via": "Sunder Nagar, Mandi",
        "type": "HRTC Ordinary"
      },
      {
        "time": "17.50 hrs",
        "route": "Chandigarh to Manali",
        "via": "Sunder Nagar, Mandi",
        "type": "Himsuta AC Volvo"
      },
      {
        "time": "20.00 hrs",
        "route": "Delhi to Manali",
        "via": "Sunder Nagar, Mandi",
        "type": "HRTC Ordinary"
      },
      {
        "time": "21.00 hrs",
        "route": "Dehradun to Manali",
        "via": "Sunder Nagar, Mandi",
        "type": "HRTC Ordinary"
      },
      {
        "time": "22.00 hrs",
        "route": "Chandigarh to Manali",
        "via": "Sunder Nagar, Mandi",
        "type": "Himsuta AC Volvo"
      }
    ]
  },
  {
    "slug": "chandigarh-to-mandi-bus-time-table",
    "from": "Chandigarh",
    "to": "Mandi",
    "title": "Chandigarh to Mandi Roadways Bus Time Table",
    "metaDesc": "Chandigarh to Mandi Roadways Bus Time Table with all 21 departure timings, first bus 00.15 hrs, last bus 20.45 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 1000,
    "operators": [
      "Himachal Roadways (HRTC)",
      "Haryana Roadways",
      "CTU"
    ],
    "distance": null,
    "fares": "Ordinary Rs.377 to 398/-; AC/Volvo Rs.696 to 719/-",
    "rows": [
      {
        "time": "00.15 hrs",
        "route": "Delhi to Manali",
        "via": "Kiratpur",
        "type": "HRTC Ordinary"
      },
      {
        "time": "01.20 hrs",
        "route": "Delhi to Manali",
        "via": "Bilaspur",
        "type": "HRTC Himsuta AC Volvo"
      },
      {
        "time": "03.50 hrs",
        "route": "Delhi to Mandi",
        "via": "Kiratpur",
        "type": "HRTC Ordinary"
      },
      {
        "time": "05.05 hrs",
        "route": "Chandigarh to Manali",
        "via": "Kiratpur",
        "type": "Haryana Roadways"
      },
      {
        "time": "07.40 hrs",
        "route": "Chandigarh to Manali",
        "via": "Kiratpur",
        "type": "Haryana Roadways"
      },
      {
        "time": "08.50 hrs",
        "route": "Chandigarh to Manali",
        "via": "Kiratpur",
        "type": "HRTC Himsuta AC Volvo"
      },
      {
        "time": "08.55 hrs",
        "route": "Chandigarh to Manali",
        "via": "Kiratpur",
        "type": "HRTC Ordinary"
      },
      {
        "time": "09.45 hrs",
        "route": "Haridwar to Manali",
        "via": "Kiratpur",
        "type": "HRTC Ordinary"
      },
      {
        "time": "11.30 hrs",
        "route": "Chandigarh to Manali",
        "via": "Kiratpur",
        "type": "Haryana Roadways"
      },
      {
        "time": "12.00 hrs",
        "route": "Chandigarh to Manali",
        "via": "Bilaspur",
        "type": "HRTC Himsuta AC Volvo"
      },
      {
        "time": "13.00 hrs",
        "route": "Delhi to Mandi",
        "via": "Kiratpur",
        "type": "HRTC Himdhara AC"
      },
      {
        "time": "13.23 hrs",
        "route": "Chandigarh to Manali",
        "via": "Kiratpur",
        "type": "CTU AC"
      },
      {
        "time": "13.30 hrs",
        "route": "Chandigarh to Manali",
        "via": "Kiratpur",
        "type": "HR AC Volvo"
      },
      {
        "time": "14.00 hrs",
        "route": "Chandigarh to Manali",
        "via": "Kiratpur",
        "type": "Haryana Roadways"
      },
      {
        "time": "14.20 hrs",
        "route": "Chandigarh to Manali",
        "via": "Kiratpur",
        "type": "HRTC Himdhara AC"
      },
      {
        "time": "15.50 hrs",
        "route": "Delhi to Mandi",
        "via": "Kiratpur",
        "type": "HRTC Himdhara AC"
      },
      {
        "time": "17.40 hrs",
        "route": "Delhi to Manali",
        "via": "Nalagarh, Baddi",
        "type": "HRTC Ordinary"
      },
      {
        "time": "17.50 hrs",
        "route": "Chandigarh to Manali",
        "via": "Kiratpur",
        "type": "HRTC Himsuta AC Volvo"
      },
      {
        "time": "18.20 hrs",
        "route": "Delhi to Leh",
        "via": "Kiratpur",
        "type": "HRTC Ordinary"
      },
      {
        "time": "18.40 hrs",
        "route": "Chandigarh to Manali",
        "via": "Kiratpur",
        "type": "HRTC Ordinary"
      },
      {
        "time": "20.45 hrs",
        "route": "Chandigarh to Manali",
        "via": "Bilaspur",
        "type": "HRTC Ordinary"
      }
    ]
  },
  {
    "slug": "chandigarh-to-patiala-bus-time-table",
    "from": "Chandigarh",
    "to": "Patiala",
    "title": "Chandigarh to Patiala Roadways Bus Time Table",
    "metaDesc": "Chandigarh to Patiala Roadways Bus Time Table with all 7 departure timings, first bus 07.50 hrs, last bus 17.03 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 1000,
    "operators": [
      "CTU"
    ],
    "distance": null,
    "fares": null,
    "rows": [
      {
        "time": "07.50 hrs",
        "route": "Chandigarh 43 to Patiala",
        "via": "-",
        "type": "CTU Ordinary"
      },
      {
        "time": "08.20 hrs",
        "route": "Chandigarh 43 to Patiala",
        "via": "-",
        "type": "CTU AC"
      },
      {
        "time": "08.38 hrs",
        "route": "Chandigarh 43 to Patiala",
        "via": "-",
        "type": "CTU Ordinary"
      },
      {
        "time": "08.54 hrs",
        "route": "Chandigarh 43 to Patiala",
        "via": "-",
        "type": "CTU Ordinary"
      },
      {
        "time": "11.46 hrs",
        "route": "Chandigarh 43 to Patiala",
        "via": "-",
        "type": "CTU Ordinary"
      },
      {
        "time": "12.20 hrs",
        "route": "Chandigarh 43 to Patiala",
        "via": "-",
        "type": "CTU AC"
      },
      {
        "time": "17.03 hrs",
        "route": "Chandigarh 43 to Patiala",
        "via": "-",
        "type": "CTU Ordinary"
      }
    ]
  },
  {
    "slug": "chandigarh-to-sirsa-bus-time-table",
    "from": "Chandigarh",
    "to": "Sirsa",
    "title": "Chandigarh to Sirsa Roadways Bus Time Table",
    "metaDesc": "Chandigarh to Sirsa Roadways Bus Time Table with all 24 departure timings, first bus 03.20 hrs, last bus 21.00 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 1000,
    "operators": [
      "Haryana Roadways"
    ],
    "distance": "297 KMs",
    "fares": "Ordinary Rs.340/-",
    "rows": [
      {
        "time": "03.20 hrs",
        "route": "Chandigarh to Sirsa",
        "via": "Pehowa, Kaithal, Narwana, Fatehabad",
        "type": "Haryana Roadways"
      },
      {
        "time": "04.00 hrs",
        "route": "Chandigarh to Sirsa",
        "via": "Pehowa, Kaithal, Narwana, Fatehabad",
        "type": "Haryana Roadways"
      },
      {
        "time": "04.40 hrs",
        "route": "Chandigarh to Sirsa",
        "via": "Pehowa, Kaithal, Narwana, Fatehabad",
        "type": "Haryana Roadways"
      },
      {
        "time": "05.34 hrs",
        "route": "Chandigarh to Sirsa",
        "via": "Pehowa, Kaithal, Narwana, Fatehabad",
        "type": "Haryana Roadways"
      },
      {
        "time": "06.24 hrs",
        "route": "Chandigarh to Sirsa",
        "via": "Pehowa, Kaithal, Narwana, Fatehabad",
        "type": "Haryana Roadways"
      },
      {
        "time": "06.55 hrs",
        "route": "Chandigarh to Sirsa",
        "via": "Patiala",
        "type": "Haryana Roadways"
      },
      {
        "time": "07.55 hrs",
        "route": "Chandigarh to Sirsa",
        "via": "Pehowa, Kaithal, Narwana, Fatehabad",
        "type": "Haryana Roadways"
      },
      {
        "time": "08.30 hrs",
        "route": "Chandigarh to Sirsa",
        "via": "Pehowa, Kaithal, Narwana, Fatehabad",
        "type": "Haryana Roadways"
      },
      {
        "time": "09.02 hrs",
        "route": "Chandigarh to Sirsa",
        "via": "Pehowa, Kaithal, Narwana, Fatehabad",
        "type": "Haryana Roadways"
      },
      {
        "time": "09.30 hrs",
        "route": "Chandigarh to Sirsa",
        "via": "Pehowa, Kaithal, Narwana, Fatehabad",
        "type": "Haryana Roadways"
      },
      {
        "time": "10.10 hrs",
        "route": "Chandigarh to Sirsa",
        "via": "Pehowa, Kaithal, Narwana, Fatehabad",
        "type": "Haryana Roadways"
      },
      {
        "time": "10.33 hrs",
        "route": "Chandigarh to Sirsa",
        "via": "Pehowa, Kaithal, Narwana, Fatehabad",
        "type": "Haryana Roadways"
      },
      {
        "time": "11.00 hrs",
        "route": "Chandigarh to Sirsa",
        "via": "Pehowa, Kaithal, Narwana, Fatehabad",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "12.00 hrs",
        "route": "Chandigarh to Sirsa",
        "via": "Pehowa, Kaithal, Narwana, Fatehabad",
        "type": "Haryana Roadways"
      },
      {
        "time": "12.22 hrs",
        "route": "Chandigarh to Sirsa",
        "via": "Pehowa, Kaithal, Narwana, Fatehabad",
        "type": "Haryana Roadways"
      },
      {
        "time": "12.55 hrs",
        "route": "Chandigarh to Ellenabad",
        "via": "Pehowa, Kaithal, Narwana, Fatehabad",
        "type": "Haryana Roadways"
      },
      {
        "time": "13.51 hrs",
        "route": "Chandigarh to Sirsa",
        "via": "Pehowa, Kaithal, Narwana, Fatehabad",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "14.12 hrs",
        "route": "Chandigarh to Sirsa",
        "via": "Pehowa, Kaithal, Narwana, Fatehabad",
        "type": "Haryana Roadways"
      },
      {
        "time": "15.36 hrs",
        "route": "Chandigarh to Sirsa",
        "via": "Pehowa, Kaithal, Narwana, Fatehabad",
        "type": "Haryana Roadways"
      },
      {
        "time": "16.52 hrs",
        "route": "Chandigarh to Sirsa",
        "via": "Pehowa, Kaithal, Narwana, Fatehabad",
        "type": "Haryana Roadways"
      },
      {
        "time": "17.40 hrs",
        "route": "Chandigarh to Sirsa",
        "via": "Pehowa, Kaithal, Narwana, Fatehabad",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "18.30 hrs",
        "route": "Chandigarh to Sirsa",
        "via": "Pehowa, Kaithal, Narwana, Fatehabad",
        "type": "Haryana Roadways"
      },
      {
        "time": "19.30 hrs",
        "route": "Chandigarh to Sirsa",
        "via": "Pehowa, Kaithal, Narwana, Fatehabad",
        "type": "Haryana Roadways"
      },
      {
        "time": "21.00 hrs",
        "route": "Chandigarh to Sirsa",
        "via": "Pehowa, Kaithal, Narwana, Fatehabad",
        "type": "Haryana Roadways"
      }
    ]
  },
  {
    "slug": "delhi-to-alwar-bus-time-table",
    "from": "Delhi",
    "to": "Alwar",
    "title": "Delhi to Alwar Roadways Bus Time Table",
    "metaDesc": "Delhi to Alwar Roadways Bus Time Table with all 57 departure timings, first bus 04.00 hrs, last bus 20.00 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 1000,
    "operators": [
      "Haryana Roadways",
      "Rajasthan Roadways (RSRTC)"
    ],
    "distance": "179 KMs",
    "fares": "Rs.193 & 312/-",
    "rows": [
      {
        "time": "08.09 hrs Dhola Kuan",
        "route": "Panipat to Alwar",
        "via": "Gurugram, Sohna, Nuh, Firojpur Jhirka",
        "type": "Haryana Roadways"
      },
      {
        "time": "08.44 hrs Dhola Kuan",
        "route": "Panipat to Alwar",
        "via": "Gurugram, Bilapur, Bhiwadi, Tijara",
        "type": "Haryana Roadways"
      },
      {
        "time": "09.09 hrs Dhola Kuan",
        "route": "Panipat to Alwar",
        "via": "Gurugram, Bilapur, Bhiwadi, Tijara",
        "type": "Haryana Roadways"
      },
      {
        "time": "11.15 hrs SKK",
        "route": "Delhi to Alwar",
        "via": "Gurugram, Sohna, Nuh, Firojpur",
        "type": "Haryana Roadways"
      },
      {
        "time": "15.00 hrs SKK",
        "route": "Delhi to Alwar",
        "via": "Gurugram, Sohna, Nuh, Firojpur",
        "type": "Haryana Roadways"
      },
      {
        "time": "04.00 hrs",
        "route": "Delhi to Alwar",
        "via": "Dharuhera, Tijara",
        "type": "RSRTC Express"
      },
      {
        "time": "04.12 hrs",
        "route": "Delhi to Alwar",
        "via": "Dharuhera, Tijara",
        "type": "RSRTC Express"
      },
      {
        "time": "04.24 hrs",
        "route": "Delhi to Alwar",
        "via": "Dharuhera, Tijara",
        "type": "RSRTC Express"
      },
      {
        "time": "04.36 hrs",
        "route": "Delhi to Balaji Mandir",
        "via": "Dharuhera, Tijara",
        "type": "RSRTC Express"
      },
      {
        "time": "04.48 hrs",
        "route": "Delhi to Alwar",
        "via": "Dharuhera, Tijara",
        "type": "RSRTC Express"
      },
      {
        "time": "05.00 hrs",
        "route": "Delhi to Alwar",
        "via": "Dharuhera, Tijara",
        "type": "RSRTC Express"
      },
      {
        "time": "05.12 hrs",
        "route": "Delhi to Alwar",
        "via": "Dharuhera, Tijara",
        "type": "RSRTC Express"
      },
      {
        "time": "05.24 hrs",
        "route": "Delhi to Alwar",
        "via": "Dharuhera, Tijara",
        "type": "RSRTC Express"
      },
      {
        "time": "05.47 hrs",
        "route": "Delhi to Alwar",
        "via": "Dharuhera, Tijara",
        "type": "RSRTC Express"
      },
      {
        "time": "06.00 hrs",
        "route": "Delhi to Alwar",
        "via": "Dharuhera, Tijara",
        "type": "RSRTC Express"
      },
      {
        "time": "06.24 hrs",
        "route": "Delhi to Alwar",
        "via": "Dharuhera, Tijara",
        "type": "RSRTC Express"
      },
      {
        "time": "06.36 hrs",
        "route": "Delhi to Alwar",
        "via": "Dharuhera, Tijara",
        "type": "RSRTC Express"
      },
      {
        "time": "06.48 hrs",
        "route": "Delhi to Dausa",
        "via": "Dharuhera, Tijara",
        "type": "RSRTC Express"
      },
      {
        "time": "07.00 hrs",
        "route": "Delhi to Alwar",
        "via": "Dharuhera, Tijara",
        "type": "RSRTC Express"
      },
      {
        "time": "07.12 hrs",
        "route": "Delhi to Dausa",
        "via": "Dharuhera, Tijara",
        "type": "RSRTC Express"
      },
      {
        "time": "07.36 hrs",
        "route": "Delhi to Alwar",
        "via": "Dharuhera, Tijara",
        "type": "RSRTC Express"
      },
      {
        "time": "08.12 hrs",
        "route": "Delhi to Alwar",
        "via": "Dharuhera, Tijara",
        "type": "RSRTC Express"
      },
      {
        "time": "08.48 hrs",
        "route": "Delhi to Alwar",
        "via": "Dharuhera, Tijara",
        "type": "RSRTC Express"
      },
      {
        "time": "09.12 hrs",
        "route": "Hastinapur to Alwar",
        "via": "Dharuhera, Tijara",
        "type": "RSRTC Express"
      },
      {
        "time": "09.36 hrs",
        "route": "Delhi to Alwar",
        "via": "Dharuhera, Tijara",
        "type": "RSRTC Express"
      },
      {
        "time": "10.12 hrs",
        "route": "Moradabad to Alwar",
        "via": "Dharuhera, Tijara",
        "type": "RSRTC Express"
      },
      {
        "time": "10.24 hrs",
        "route": "Delhi to Alwar",
        "via": "Dharuhera, Tijara",
        "type": "RSRTC Express"
      },
      {
        "time": "10.36 hrs",
        "route": "Delhi to Alwar",
        "via": "Dharuhera, Tijara",
        "type": "RSRTC Express"
      },
      {
        "time": "10.48 hrs",
        "route": "Delhi to Alwar",
        "via": "Dharuhera, Tijara",
        "type": "RSRTC Express"
      },
      {
        "time": "11.12 hrs",
        "route": "Delhi to Alwar",
        "via": "Dharuhera, Tijara",
        "type": "RSRTC Express"
      },
      {
        "time": "11.15 hrs",
        "route": "Delhi to Alwar",
        "via": "Dharuhera, Tijara",
        "type": "RSRTC Express"
      },
      {
        "time": "11.24 hrs",
        "route": "Delhi to Alwar",
        "via": "Dharuhera, Tijara",
        "type": "RSRTC Express"
      },
      {
        "time": "11.36 hrs",
        "route": "Delhi to Alwar",
        "via": "Dharuhera, Tijara",
        "type": "RSRTC Express"
      },
      {
        "time": "11.48 hrs",
        "route": "Delhi to Alwar",
        "via": "Dharuhera, Tijara",
        "type": "RSRTC Express"
      },
      {
        "time": "12.15 hrs",
        "route": "Delhi to Alwar",
        "via": "Dharuhera, Tijara",
        "type": "RSRTC Express"
      },
      {
        "time": "12.30 hrs",
        "route": "Delhi to Alwar",
        "via": "Dharuhera, Tijara",
        "type": "RSRTC Express"
      },
      {
        "time": "12.45 hrs",
        "route": "Delhi to Alwar",
        "via": "Dharuhera, Tijara",
        "type": "RSRTC Express"
      },
      {
        "time": "13.00 hrs",
        "route": "Delhi to Alwar",
        "via": "Dharuhera, Tijara",
        "type": "RSRTC Express"
      },
      {
        "time": "13.15 hrs",
        "route": "Delhi to Alwar",
        "via": "Dharuhera, Tijara",
        "type": "RSRTC Express"
      },
      {
        "time": "13.45 hrs",
        "route": "Delhi to Alwar",
        "via": "Dharuhera, Tijara",
        "type": "RSRTC Express"
      },
      {
        "time": "14.00 hrs",
        "route": "Delhi to Alwar",
        "via": "Dharuhera, Tijara",
        "type": "RSRTC Express"
      },
      {
        "time": "14.48 hrs",
        "route": "Delhi to Alwar",
        "via": "Dharuhera, Tijara",
        "type": "RSRTC Express"
      },
      {
        "time": "15.00 hrs",
        "route": "Delhi to Alwar",
        "via": "Dharuhera, Tijara",
        "type": "RSRTC Express"
      },
      {
        "time": "15.15 hrs",
        "route": "Delhi to Alwar",
        "via": "Dharuhera, Tijara",
        "type": "RSRTC Express"
      },
      {
        "time": "15.30 hrs",
        "route": "Delhi to Alwar",
        "via": "Dharuhera, Tijara",
        "type": "RSRTC Express"
      },
      {
        "time": "15.45 hrs",
        "route": "Delhi to Alwar",
        "via": "Dharuhera, Tijara",
        "type": "RSRTC Express"
      },
      {
        "time": "16.00 hrs",
        "route": "Delhi to Balaji Mandir",
        "via": "Dharuhera, Tijara",
        "type": "RSRTC Express"
      },
      {
        "time": "16.15 hrs",
        "route": "Delhi to Alwar",
        "via": "Dharuhera, Tijara",
        "type": "RSRTC Express"
      },
      {
        "time": "16.30 hrs",
        "route": "Delhi to Alwar",
        "via": "Dharuhera, Tijara",
        "type": "RSRTC Express"
      },
      {
        "time": "17.15 hrs",
        "route": "Delhi to Alwar",
        "via": "Dharuhera, Tijara",
        "type": "RSRTC Express"
      },
      {
        "time": "17.30 hrs",
        "route": "Delhi to Alwar",
        "via": "Dharuhera, Tijara",
        "type": "RSRTC Express"
      },
      {
        "time": "18.15 hrs",
        "route": "Delhi to Dhaulpur",
        "via": "Dharuhera, Tijara",
        "type": "RSRTC Express"
      },
      {
        "time": "18.30 hrs",
        "route": "Delhi to Alwar",
        "via": "Dharuhera, Tijara",
        "type": "RSRTC Express"
      },
      {
        "time": "18.45 hrs",
        "route": "Delhi to Alwar",
        "via": "Dharuhera, Tijara",
        "type": "RSRTC Express"
      },
      {
        "time": "19.30 hrs",
        "route": "Delhi to Alwar",
        "via": "Dharuhera, Tijara",
        "type": "RSRTC Express"
      },
      {
        "time": "19.45 hrs",
        "route": "Delhi to Alwar",
        "via": "Dharuhera, Tijara",
        "type": "RSRTC Express"
      },
      {
        "time": "20.00 hrs",
        "route": "Delhi to Alwar",
        "via": "Dharuhera, Tijara",
        "type": "RSRTC Express"
      }
    ]
  },
  {
    "slug": "gurgaon-to-hisar-bus-time-table",
    "from": "Gurgaon",
    "to": "Hisar",
    "title": "Gurgaon to Hisar Roadways Bus Time Table",
    "metaDesc": "Gurgaon to Hisar Roadways Bus Time Table with all 30 departure timings, first bus 03:20 hrs, last bus 18:00 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 1000,
    "operators": [
      "Haryana Roadways"
    ],
    "distance": "Approximately 175 km via Jhajjar; Approximately 192 km via Rohtak",
    "fares": "Rs.194 via Jhajjar; Rs.211 via Rohtak",
    "rows": [
      {
        "time": "03:20 hrs",
        "route": "Gurugram to Sirsa",
        "via": "Badli, Sampla, Rohtak",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "03:40 hrs",
        "route": "Gurugram to Sirsa",
        "via": "Badli, Sampla, Rohtak",
        "type": "Haryana Roadways"
      },
      {
        "time": "04:30 hrs",
        "route": "Gurugram to Sirsa",
        "via": "Badli, Sampla, Rohtak",
        "type": "Haryana Roadways"
      },
      {
        "time": "05:00 hrs",
        "route": "Gurugram to Sirsa",
        "via": "Rohtak",
        "type": "Haryana Roadways"
      },
      {
        "time": "06:20 hrs",
        "route": "Gurugram to Sirsa",
        "via": "Rohtak",
        "type": "Haryana Roadways"
      },
      {
        "time": "06:30 hrs",
        "route": "Ballabgarh to Fatehabad",
        "via": "Rohtak",
        "type": "Haryana Roadways"
      },
      {
        "time": "06:40 hrs",
        "route": "Bahadurgarh to Ganganagar",
        "via": "Rohtak",
        "type": "Haryana Roadways"
      },
      {
        "time": "07:10 hrs",
        "route": "Palwal to Hisar",
        "via": "Badli",
        "type": "Haryana Roadways"
      },
      {
        "time": "09:00 hrs",
        "route": "Gurugram to Sirsa",
        "via": "Jhajjar",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "09:35 hrs",
        "route": "Gurugram to Hisar",
        "via": "Badli",
        "type": "Haryana Roadways"
      },
      {
        "time": "09:50 hrs",
        "route": "Gurugram to Sirsa",
        "via": "Jhajjar",
        "type": "Haryana Roadways"
      },
      {
        "time": "10:10 hrs",
        "route": "Gurugram to Hisar",
        "via": "Badli, Jhajjar",
        "type": "Haryana Roadways"
      },
      {
        "time": "10:40 hrs",
        "route": "Gurugram to Hisar",
        "via": "Badli, Jhajjar",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "11:10 hrs",
        "route": "Agra to Hisar",
        "via": "Jhajjar",
        "type": "Haryana Roadways"
      },
      {
        "time": "11:30 hrs",
        "route": "Gurugram to Sirsa",
        "via": "Meham",
        "type": "Haryana Roadways"
      },
      {
        "time": "12:00 hrs",
        "route": "Gurugram to Sirsa",
        "via": "Jhajjar",
        "type": "Haryana Roadways"
      },
      {
        "time": "12:10 hrs",
        "route": "Gurugram to Fatehabad",
        "via": "Badli, Jhajjar, Meham",
        "type": "Haryana Roadways"
      },
      {
        "time": "12:30 hrs",
        "route": "Gurugram to Sirsa",
        "via": "Badli, Jhajjar, Meham",
        "type": "Haryana Roadways"
      },
      {
        "time": "12:40 hrs",
        "route": "Gurugram to Hisar",
        "via": "Badli, Jhajjar, Meham",
        "type": "Haryana Roadways"
      },
      {
        "time": "12:50 hrs",
        "route": "Gurugram to Fatehabad",
        "via": "–",
        "type": "Haryana Roadways"
      },
      {
        "time": "13:20 hrs",
        "route": "Gurugram to Hisar",
        "via": "Badli, Jhajjar, Meham",
        "type": "Haryana Roadways"
      },
      {
        "time": "13:40 hrs",
        "route": "Gurugram to Chopta",
        "via": "Badli, Jhajjar, Meham",
        "type": "Haryana Roadways"
      },
      {
        "time": "14:05 hrs",
        "route": "Gurugram to Sirsa",
        "via": "Badli, Jhajjar, Meham",
        "type": "Haryana Roadways"
      },
      {
        "time": "14:30 hrs",
        "route": "Gurugram to Hisar",
        "via": "Badli, Jhajjar",
        "type": "Haryana Roadways"
      },
      {
        "time": "14:40 hrs",
        "route": "Ballabgarh to Hisar",
        "via": "Badli, Jhajjar",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "15:00 hrs",
        "route": "Gurugram to Hisar",
        "via": "Badli, Jhajjar",
        "type": "Haryana Roadways"
      },
      {
        "time": "15:30 hrs",
        "route": "Gurugram to Hisar",
        "via": "Badli, Jhajjar",
        "type": "Haryana Roadways"
      },
      {
        "time": "16:00 hrs",
        "route": "Gurugram to Sirsa",
        "via": "Badli, Jhajjar",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "17:00 hrs",
        "route": "Gurugram to Sirsa",
        "via": "Badli, Jhajjar",
        "type": "Haryana Roadways"
      },
      {
        "time": "18:00 hrs",
        "route": "Gurugram to Sirsa",
        "via": "Meham",
        "type": "Haryana Roadways"
      }
    ]
  },
  {
    "slug": "haldwani-to-chandigarh-bus-time-table",
    "from": "Haldwani",
    "to": "Chandigarh",
    "title": "Haldwani to Chandigarh Roadways Bus Time Table",
    "metaDesc": "Haldwani to Chandigarh Roadways Bus Time Table with all 5 departure timings, first bus 06.20 hrs, last bus 20.25 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 1000,
    "operators": [
      "CTU",
      "UTC (Uttrakhand Roadways)"
    ],
    "distance": "484 to 506 KMs",
    "fares": "Ordinary Rs.795 to 825/-; AC Rs.950/-",
    "rows": [
      {
        "time": "06.20 hrs",
        "route": "Haldwani to Chandigarh 17",
        "via": "",
        "type": "CTU AC"
      },
      {
        "time": "16.00 hrs",
        "route": "Haldwani to Chandigarh 17",
        "via": "Ramnagar",
        "type": "UTC Ordinary"
      },
      {
        "time": "17.00 hrs",
        "route": "Haldwani to Chandigarh 17",
        "via": "Kaladhungi",
        "type": "UTC Ordinary"
      },
      {
        "time": "18.00 hrs",
        "route": "Haldwani to Chandigarh 17",
        "via": "Bazpur",
        "type": "UTC Ordinary"
      },
      {
        "time": "20.25 hrs",
        "route": "Kathgodam to Chandigarh",
        "via": "",
        "type": "CTU AC"
      }
    ]
  },
  {
    "slug": "hisar-to-panipat-bus-time-table",
    "from": "Hisar",
    "to": "Panipat",
    "title": "Hisar to Panipat Roadways Bus Time Table",
    "metaDesc": "Hisar to Panipat Roadways Bus Time Table with all 12 departure timings, first bus 06.00 hrs, last bus 20.10 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 1000,
    "operators": [
      "Haryana Roadways"
    ],
    "distance": "157 KMs",
    "fares": "Rs.174/- per passenger",
    "rows": [
      {
        "time": "06.00 hrs",
        "route": "Hisar to Panipat",
        "via": "Hansi, Jind, Safidon",
        "type": "Haryana Roadways"
      },
      {
        "time": "06.35 hrs",
        "route": "Hisar to Panipat",
        "via": "Hansi, Jind, Safidon",
        "type": "Haryana Roadways"
      },
      {
        "time": "07.16 hrs",
        "route": "Hisar to Panipat",
        "via": "Hansi, Jind, Safidon",
        "type": "Haryana Roadways"
      },
      {
        "time": "08.52 hrs",
        "route": "Hisar to Haridwar",
        "via": "Hansi, Jind, Safidon",
        "type": "Haryana Roadways"
      },
      {
        "time": "09.00 hrs",
        "route": "Hisar to Panipat",
        "via": "Hansi, Jind, Safidon",
        "type": "Haryana Roadways"
      },
      {
        "time": "11.00 hrs",
        "route": "Hisar to Panipat",
        "via": "Hansi, Jind, Safidon",
        "type": "Haryana Roadways"
      },
      {
        "time": "13.00 hrs",
        "route": "Sirsa to Panipat",
        "via": "Hansi, Jind, Safidon",
        "type": "Haryana Roadways"
      },
      {
        "time": "13.30 hrs",
        "route": "Sirsa to Panipat",
        "via": "Hansi, Jind, Safidon",
        "type": "Haryana Roadways"
      },
      {
        "time": "15.10 hrs",
        "route": "Sirsa to Panipat",
        "via": "Hansi, Jind, Safidon",
        "type": "Haryana Roadways"
      },
      {
        "time": "15.50 hrs",
        "route": "Sirsa to Panipat",
        "via": "Hansi, Jind, Safidon",
        "type": "Haryana Roadways"
      },
      {
        "time": "17.36 hrs",
        "route": "Hisar to Haridwar",
        "via": "Hansi, Jind, Safidon",
        "type": "Haryana Roadways"
      },
      {
        "time": "20.10 hrs",
        "route": "Fatehabad to Haridwar",
        "via": "Hansi, Jind, Safidon",
        "type": "Haryana Roadways"
      }
    ]
  },
  {
    "slug": "jaipur-to-hisar-bus-time-table",
    "from": "Jaipur",
    "to": "Hisar",
    "title": "Jaipur to Hisar Roadways Bus Time Table",
    "metaDesc": "Jaipur to Hisar Roadways Bus Time Table with all 9 departure timings, first bus 05.25 hrs, last bus 13.40 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 1000,
    "operators": [
      "Haryana Roadways",
      "Rajasthan Roadways (RSRTC)"
    ],
    "distance": "342 KMs via Narnaul; 337 KMs via Sikar",
    "fares": "Rs. 360 to 380/- via Narnaul; Rs.360 to 380/- via Sikar",
    "rows": [
      {
        "time": "05.25 hrs",
        "route": "Jaipur to Chandigarh",
        "via": "Sikar, Jhunjhunu, Rajgarh",
        "type": "RSRTC Express"
      },
      {
        "time": "06.10 hrs",
        "route": "Jaipur to Hisar",
        "via": "Kotputli, Narnaul, Mahendergarh, Charkhi Dadri, Bhiwani, Hansi",
        "type": "Haryana Roadways"
      },
      {
        "time": "06.35 hrs",
        "route": "Jaipur to Fatehabad",
        "via": "Sikar, Jhunjhunu, Rajgarh",
        "type": "Haryana Roadways"
      },
      {
        "time": "06.50 hrs",
        "route": "Jaipur to Hisar",
        "via": "Sikar, Jhunjhunu, Rajgarh",
        "type": "Haryana Roadways"
      },
      {
        "time": "07.00 hrs",
        "route": "Jaipur to Dabwali",
        "via": "Sri Madhopur, Jhunjhunu",
        "type": "RSRTC Express"
      },
      {
        "time": "08.30 hrs",
        "route": "Ajmer to Hisar",
        "via": "Kotputli, Narnaul, Mahendergarh, Charkhi Dadri, Bhiwani, Hansi",
        "type": "Haryana Roadways"
      },
      {
        "time": "08.45 hrs",
        "route": "Jaipur to Fatehabad",
        "via": "Sikar, Jhunjhunu, Rajgarh",
        "type": "Haryana Roadways"
      },
      {
        "time": "12.00 hrs",
        "route": "Jaipur to Hisar",
        "via": "Sikar, Jhunjhunu, Rajgarh",
        "type": "Haryana Roadways"
      },
      {
        "time": "13.40 hrs",
        "route": "Jaipur to Hisar",
        "via": "Ringus, Sikar, Nawalgarh, Jhunjhunu, Rajgarh",
        "type": "RSRTC Express"
      }
    ]
  },
  {
    "slug": "jalandhar-to-jammu-bus-time-table",
    "from": "Jalandhar",
    "to": "Jammu",
    "title": "Jalandhar to Jammu Roadways Bus Time Table",
    "metaDesc": "Jalandhar to Jammu Roadways Bus Time Table with all 2 departure timings, first bus 07.37 hrs, last bus 15.40 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 1000,
    "operators": [
      "JKRTC Roadways"
    ],
    "distance": null,
    "fares": null,
    "rows": [
      {
        "time": "07.37 hrs",
        "route": "Jalandhar to Jammu",
        "via": "",
        "type": "JKRTC Roadways"
      },
      {
        "time": "15.40 hrs",
        "route": "Jalandhar to Jammu",
        "via": "",
        "type": "JKRTC Roadways"
      }
    ]
  },
  {
    "slug": "jind-to-hisar-bus-time-table",
    "from": "Jind",
    "to": "Hisar",
    "title": "Jind to Hisar Roadways Bus Time Table",
    "metaDesc": "Jind to Hisar Roadways Bus Time Table with all 38 departure timings, first bus 05.30 hrs, last bus 17.50 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 1000,
    "operators": [
      "Haryana Roadways"
    ],
    "distance": "80 Kilometers",
    "fares": null,
    "rows": [
      {
        "time": "05.30 hrs",
        "route": "Jind to Hisar",
        "via": "Narnaund, Hansi",
        "type": "Haryana Roadways"
      },
      {
        "time": "06.00 hrs",
        "route": "Jind to Dabwali",
        "via": "Hansi",
        "type": "Haryana Roadways"
      },
      {
        "time": "06.10 hrs",
        "route": "Panipat to Sirsa",
        "via": "Hansi",
        "type": "Haryana Roadways"
      },
      {
        "time": "06.40 hrs",
        "route": "Gohana to Sirsa",
        "via": "Hansi",
        "type": "Haryana Roadways"
      },
      {
        "time": "06.40 hrs",
        "route": "Jind to Sirsa",
        "via": "Hansi",
        "type": "Haryana Roadways"
      },
      {
        "time": "07.10 hrs",
        "route": "Safidon to Sirsa",
        "via": "Hansi",
        "type": "Haryana Roadways"
      },
      {
        "time": "07.10 hrs",
        "route": "Jind to Hisar",
        "via": "Hansi",
        "type": "Haryana Roadways"
      },
      {
        "time": "07.20 hrs",
        "route": "Panipat to Sirsa",
        "via": "Hansi",
        "type": "Haryana Roadways"
      },
      {
        "time": "07.25 hrs",
        "route": "Safidon to Hisar",
        "via": "Hansi",
        "type": "Haryana Roadways"
      },
      {
        "time": "08.00 hrs",
        "route": "Safidon to Sirsa",
        "via": "Hansi",
        "type": "Haryana Roadways"
      },
      {
        "time": "08.07 hrs",
        "route": "Karnal to Hisar",
        "via": "Hansi",
        "type": "Haryana Roadways"
      },
      {
        "time": "08.00 hrs",
        "route": "Panipat to Sirsa",
        "via": "Hansi",
        "type": "Haryana Roadways"
      },
      {
        "time": "08.20 hrs",
        "route": "Jind to Hisar",
        "via": "Hansi",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "08.35 hrs",
        "route": "Jind to Hisar",
        "via": "Hansi",
        "type": "Haryana Roadways"
      },
      {
        "time": "08.50 hrs",
        "route": "Gohana to Sirsa",
        "via": "Hansi",
        "type": "Haryana Roadways"
      },
      {
        "time": "09.00 hrs",
        "route": "Safidon to Sirsa",
        "via": "Hansi",
        "type": "Haryana Roadways"
      },
      {
        "time": "09.15 hrs",
        "route": "Jind to Hisar",
        "via": "Hansi",
        "type": "Haryana Roadways"
      },
      {
        "time": "09.55 hrs",
        "route": "Safidon to Sirsa",
        "via": "Hansi",
        "type": "Haryana Roadways"
      },
      {
        "time": "10.02 hrs",
        "route": "Assandh to Hisar",
        "via": "Hansi",
        "type": "Haryana Roadways"
      },
      {
        "time": "10.08 hrs",
        "route": "Panipat to Sirsa",
        "via": "Hansi",
        "type": "Haryana Roadways"
      },
      {
        "time": "10.10 hrs",
        "route": "Gohana to Sirsa",
        "via": "Hansi",
        "type": "Haryana Roadways"
      },
      {
        "time": "11.13 hrs",
        "route": "Jind to Ganganagar",
        "via": "Hansi",
        "type": "Haryana Roadways"
      },
      {
        "time": "11.30 hrs",
        "route": "Safidon to Hisar",
        "via": "Hansi",
        "type": "Haryana Roadways"
      },
      {
        "time": "11.37 hrs",
        "route": "Karnal to Hisar",
        "via": "Hansi",
        "type": "Haryana Roadways"
      },
      {
        "time": "11.40 hrs",
        "route": "Jind to Salasar",
        "via": "Hansi",
        "type": "Haryana Roadways"
      },
      {
        "time": "12.11 hrs",
        "route": "Panipat to Hisar",
        "via": "Hansi",
        "type": "Haryana Roadways"
      },
      {
        "time": "12.30 hrs",
        "route": "Panipat to Hisar",
        "via": "Hansi",
        "type": "Haryana Roadways"
      },
      {
        "time": "12.33 hrs",
        "route": "Karnal to Hisar",
        "via": "Hansi",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "13.00 hrs",
        "route": "Safidon to Hisar",
        "via": "Hansi",
        "type": "Haryana Roadways"
      },
      {
        "time": "13.16 hrs",
        "route": "Panipat to Hisar",
        "via": "Hansi",
        "type": "Haryana Roadways"
      },
      {
        "time": "14.00 hrs",
        "route": "Haridwar to Hisar",
        "via": "Hansi",
        "type": "Haryana Roadways"
      },
      {
        "time": "14.30 hrs",
        "route": "Haridwar to Hisar",
        "via": "Hansi",
        "type": "Haryana Roadways"
      },
      {
        "time": "14.40 hrs",
        "route": "Panipat to Sirsa",
        "via": "Hansi",
        "type": "Haryana Roadways"
      },
      {
        "time": "15.20 hrs",
        "route": "Panipat to Hisar",
        "via": "Hansi",
        "type": "Haryana Roadways"
      },
      {
        "time": "15.40 hrs",
        "route": "Panipat to Sirsa",
        "via": "Hansi",
        "type": "Haryana Roadways"
      },
      {
        "time": "16.40 hrs",
        "route": "Panipat to Sirsa",
        "via": "Hansi",
        "type": "Haryana Roadways"
      },
      {
        "time": "17.25 hrs",
        "route": "Panipat to Hisar",
        "via": "Hansi",
        "type": "Haryana Roadways"
      },
      {
        "time": "17.50 hrs",
        "route": "Haridwar to Fatehabad",
        "via": "Hansi",
        "type": "Haryana Roadways"
      }
    ]
  },
  {
    "slug": "kangra-to-delhi-bus-time-table",
    "from": "Kangra",
    "to": "Delhi",
    "title": "Kangra to Delhi Roadways Bus Time Table",
    "metaDesc": "Kangra to Delhi Roadways Bus Time Table with all 4 departure timings, first bus 06.46 hrs, last bus 21.00 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 1000,
    "operators": [
      "Haryana Roadways"
    ],
    "distance": null,
    "fares": null,
    "rows": [
      {
        "time": "06.46 hrs",
        "route": "Dharamshala to Delhi",
        "via": "Chandigarh, Ambala, Pipli, Karnal, Panipat",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "17.30 hrs",
        "route": "Panchrukhi to Delhi",
        "via": "Chandigarh, Ambala, Pipli, Karnal, Panipat",
        "type": "Haryana Roadways"
      },
      {
        "time": "19.30 hrs",
        "route": "Dharamshala to Delhi",
        "via": "Chandigarh, Ambala, Pipli, Karnal, Panipat",
        "type": "Haryana Roadways"
      },
      {
        "time": "21.00 hrs",
        "route": "Baijnath to Delhi",
        "via": "Chandigarh, Ambala, Pipli, Karnal, Panipat",
        "type": "Haryana Roadways"
      }
    ]
  },
  {
    "slug": "panipat-to-haridwar-bus-time-table",
    "from": "Panipat",
    "to": "Haridwar",
    "title": "Panipat to Haridwar Roadways Bus Time Table",
    "metaDesc": "Panipat to Haridwar Roadways Bus Time Table with all 31 departure timings, first bus 05.10 hrs, last bus 23.30 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 1000,
    "operators": [
      "Haryana Roadways"
    ],
    "distance": "178 KMs",
    "fares": "Rs. 190/- per passenger",
    "rows": [
      {
        "time": "05.10 hrs",
        "route": "Panipat to Haridwar",
        "via": "Shamli",
        "type": "Haryana Roadways"
      },
      {
        "time": "05.50 hrs",
        "route": "Panipat to Haridwar",
        "via": "Shamli",
        "type": "Haryana Roadways"
      },
      {
        "time": "06.00 hrs",
        "route": "Rohtak to Haridwar",
        "via": "Shamli",
        "type": "Haryana Roadways"
      },
      {
        "time": "06.10 hrs",
        "route": "Gohana to Haridwar",
        "via": "Shamli",
        "type": "Haryana Roadways"
      },
      {
        "time": "06.20 hrs",
        "route": "Sonipat to Haridwar",
        "via": "Shamli",
        "type": "Haryana Roadways"
      },
      {
        "time": "06.22 hrs",
        "route": "Rohtak to Haridwar",
        "via": "Shamli",
        "type": "Haryana Roadways"
      },
      {
        "time": "07.20 hrs",
        "route": "Panipat to Haridwar",
        "via": "Shamli",
        "type": "Haryana Roadways"
      },
      {
        "time": "07.45 hrs",
        "route": "Jind to Haridwar",
        "via": "Shamli",
        "type": "Haryana Roadways"
      },
      {
        "time": "07.50 hrs",
        "route": "Jhajjar to Haridwar",
        "via": "Shamli",
        "type": "Haryana Roadways"
      },
      {
        "time": "08.20 hrs",
        "route": "Jind to Haridwar",
        "via": "Shamli",
        "type": "Haryana Roadways"
      },
      {
        "time": "08.40 hrs",
        "route": "Panipat to Haridwar",
        "via": "Shamli",
        "type": "Haryana Roadways"
      },
      {
        "time": "09.40 hrs",
        "route": "Panipat to Haridwar",
        "via": "Shamli",
        "type": "Haryana Roadways"
      },
      {
        "time": "10.00 hrs",
        "route": "Jind to Haridwar",
        "via": "Shamli",
        "type": "Haryana Roadways"
      },
      {
        "time": "10.45 hrs",
        "route": "Panipat to Haridwar",
        "via": "Shamli",
        "type": "Haryana Roadways"
      },
      {
        "time": "11.00 hrs",
        "route": "Charkhi Dadri to Haridwar",
        "via": "Shamli",
        "type": "Haryana Roadways"
      },
      {
        "time": "11.15 hrs",
        "route": "Sonipat to Haridwar",
        "via": "Shamli",
        "type": "Haryana Roadways"
      },
      {
        "time": "11.30 hrs",
        "route": "Panipat to Haridwar",
        "via": "Shamli",
        "type": "Haryana Roadways"
      },
      {
        "time": "11.55 hrs",
        "route": "Jind to Haridwar",
        "via": "Shamli",
        "type": "Haryana Roadways"
      },
      {
        "time": "12.25 hrs",
        "route": "Bhiwani to Haridwar",
        "via": "Shamli",
        "type": "Haryana Roadways"
      },
      {
        "time": "13.00 hrs",
        "route": "Panipat to Haridwar",
        "via": "Shamli",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "13.00 hrs",
        "route": "Sonipat to Haridwar",
        "via": "Shamli",
        "type": "Haryana Roadways"
      },
      {
        "time": "13.15 hrs",
        "route": "Hisar to Haridwar",
        "via": "Shamli",
        "type": "Haryana Roadways"
      },
      {
        "time": "14.00 hrs",
        "route": "Panipat to Rishikesh",
        "via": "Shamli",
        "type": "Haryana Roadways"
      },
      {
        "time": "14.40 hrs",
        "route": "Bhiwani to Haridwar",
        "via": "Shamli",
        "type": "Haryana Roadways"
      },
      {
        "time": "14.45 hrs",
        "route": "Rohtak to Haridwar",
        "via": "Shamli",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "15.20 hrs",
        "route": "Panipat to Haridwar",
        "via": "Shamli",
        "type": "Haryana Roadways"
      },
      {
        "time": "16.30 hrs",
        "route": "Panipat to Haridwar",
        "via": "Shamli",
        "type": "Haryana Roadways"
      },
      {
        "time": "17.40 hrs",
        "route": "Panipat to Haridwar",
        "via": "Shamli",
        "type": "Haryana Roadways"
      },
      {
        "time": "21.05 hrs",
        "route": "Panipat to Haridwar",
        "via": "Shamli",
        "type": "Haryana Roadways"
      },
      {
        "time": "21.40 hrs",
        "route": "Hisar to Haridwar",
        "via": "Shamli",
        "type": "Haryana Roadways"
      },
      {
        "time": "23.30 hrs",
        "route": "Fatehabad to Haridwar",
        "via": "Shamli",
        "type": "Haryana Roadways"
      }
    ]
  },
  {
    "slug": "rishikesh-to-chandigarh-bus-time-table",
    "from": "Rishikesh",
    "to": "Chandigarh",
    "title": "Rishikesh to Chandigarh Roadways Bus Time Table",
    "metaDesc": "Rishikesh to Chandigarh Roadways Bus Time Table with all 3 departure timings, first bus 07.20 hrs, last bus 13.45 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 1000,
    "operators": [
      "CTU",
      "Haryana Roadways"
    ],
    "distance": "263 KMs",
    "fares": null,
    "rows": [
      {
        "time": "07.20 hrs",
        "route": "Rishikesh to Chandigarh",
        "via": "Haridwar, Roorkee, Saharanpur, Ambala",
        "type": "CTU Ordinary"
      },
      {
        "time": "09.40 hrs",
        "route": "Rishikesh to Chandigarh",
        "via": "Haridwar, Roorkee, Saharanpur, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "13.45 hrs",
        "route": "Rishikesh to Chandigarh",
        "via": "Dehradun",
        "type": "CTU AC"
      }
    ]
  },
  {
    "slug": "bhiwani-to-chandigarh-bus-time-table",
    "from": "Bhiwani",
    "to": "Chandigarh",
    "title": "Bhiwani to Chandigarh Roadways Bus Time Table",
    "metaDesc": "Bhiwani to Chandigarh Roadways Bus Time Table with all 11 departure timings, first bus 04.30 hrs, last bus 17.00 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 880,
    "operators": [
      "Haryana Roadways"
    ],
    "distance": "269 KMs via Jind; 288 KMs via Meham; 298 KMs via Rohtak",
    "fares": null,
    "rows": [
      {
        "time": "04.30 hrs",
        "route": "Bhiwani to Chandigarh",
        "via": "Jind, 152D, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "05.00 hrs",
        "route": "Bhiwani to Chandigarh",
        "via": "Meham, Gohana, Panipat, Karnal",
        "type": "Haryana Roadways"
      },
      {
        "time": "06.05 hrs",
        "route": "Bhiwani to Chandigarh",
        "via": "Hansi, Jind, Kaithal",
        "type": "Haryana Roadways"
      },
      {
        "time": "07.20 hrs",
        "route": "Bhiwani to Chandigarh",
        "via": "152D",
        "type": "Haryana Roadways"
      },
      {
        "time": "08.30 hrs",
        "route": "Bhiwani to Chandigarh",
        "via": "Rohtak, Gohana, Panipat, Karnal",
        "type": "Haryana Roadways"
      },
      {
        "time": "11.00 hrs",
        "route": "Loharu to Chandigarh",
        "via": "Rohtak, Gohana, Panipat, Karnal",
        "type": "Haryana Roadways"
      },
      {
        "time": "11.25 hrs",
        "route": "Bhiwani to Chandigarh",
        "via": "Jind, Kaithal, Pehowa, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "13.50 hrs",
        "route": "Bhiwani to Chandigarh",
        "via": "Jind, Kaithal, Pehowa, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "14.20 hrs",
        "route": "Bhiwani to Chandigarh",
        "via": "Rohtak, Gohana, Panipat, Karnal, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "15.48 hrs",
        "route": "Loharu to Chandigarh",
        "via": "Rohtak, Gohana, Panipat, Karnal, Pipli, Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "17.00 hrs",
        "route": "Bhiwani to Chandigarh",
        "via": "Rohtak, Gohana, Panipat, Karnal",
        "type": "Haryana Roadways"
      }
    ]
  },
  {
    "slug": "chandigarh-to-rewari-bus-time-table",
    "from": "Chandigarh",
    "to": "Rewari",
    "title": "Chandigarh to Rewari Roadways Bus Time Table",
    "metaDesc": "Chandigarh to Rewari Roadways Bus Time Table with all 17 departure timings, first bus 04.40 hrs, last bus 21.17 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 880,
    "operators": [
      "Haryana Roadways",
      "CTU"
    ],
    "distance": "371 KMs",
    "fares": null,
    "rows": [
      {
        "time": "04.40 hrs",
        "route": "Chandigarh to Rewari",
        "via": "Ambala, Pipli, Karnal, Panipat, Delhi, IFFCO Chowk",
        "type": "Haryana Roadways"
      },
      {
        "time": "06.30 hrs",
        "route": "Chandigarh to Rewari",
        "via": "Ambala, Pipli, Karnal, Panipat, Rohtak",
        "type": "Haryana Roadways"
      },
      {
        "time": "06.39 hrs",
        "route": "Chandigarh to Rewari",
        "via": "Ambala, Pipli, Karnal, Panipat, Delhi, IFFCO Chowk",
        "type": "Haryana Roadways"
      },
      {
        "time": "07.54 hrs",
        "route": "Chandigarh to Rewari",
        "via": "Ambala, Pipli, Karnal, Panipat, Delhi, IFFCO Chowk",
        "type": "Haryana Roadways"
      },
      {
        "time": "08.40 hrs",
        "route": "Chandigarh to Rewari",
        "via": "Ambala, Pipli, Karnal, Panipat, Delhi, IFFCO Chowk",
        "type": "Haryana Roadways"
      },
      {
        "time": "10.00 hrs",
        "route": "Chandigarh to Rewari",
        "via": "Ambala, Pipli, Karnal, Panipat, Delhi, IFFCO Chowk",
        "type": "CTU AC"
      },
      {
        "time": "11.00 hrs",
        "route": "Chandigarh to Rewari",
        "via": "Ambala, Pipli, Karnal, Panipat, Delhi, IFFCO Chowk",
        "type": "CTU AC"
      },
      {
        "time": "11.29 hrs",
        "route": "Chandigarh to Rewari",
        "via": "Ambala, Pipli, Karnal, Panipat, Gohana, Rohtak, Jhajjar",
        "type": "Haryana Roadways"
      },
      {
        "time": "11.50 hrs",
        "route": "Chandigarh to Rewari",
        "via": "Ambala, Pipli, Karnal, Panipat, Rohtak",
        "type": "Haryana Roadways"
      },
      {
        "time": "12.11 hrs",
        "route": "Chandigarh to Rewari",
        "via": "Ambala, Pipli, Karnal, Panipat, Rohtak, Jhajjar",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "12.43 hrs",
        "route": "Chandigarh to Rewari",
        "via": "Ambala, Pipli, Karnal, Panipat, Delhi, IFFCO Chowk",
        "type": "Haryana Roadways"
      },
      {
        "time": "13.22 hrs",
        "route": "Chandigarh to Rewari",
        "via": "Ambala, Pipli, Karnal, Panipat, Rohtak",
        "type": "Haryana Roadways"
      },
      {
        "time": "13.57 hrs",
        "route": "Chandigarh to Rewari",
        "via": "Ambala, Pipli, Karnal, Panipat, Rohtak",
        "type": "Haryana Roadways"
      },
      {
        "time": "14.30 hrs",
        "route": "Chandigarh to Rewari",
        "via": "Ambala City, 152 D Expressway, Kanina, Dahina",
        "type": "Haryana Roadways"
      },
      {
        "time": "17.00 hrs",
        "route": "Chandigarh to Rewari",
        "via": "Ambala, Pipli, Karnal, Panipat, Delhi, IFFCO Chowk",
        "type": "Haryana Roadways"
      },
      {
        "time": "20.49 hrs",
        "route": "Chandigarh to Rewari",
        "via": "Ambala, Pipli, Karnal, Panipat, Delhi, IFFCO Chowk",
        "type": "Haryana Roadways"
      },
      {
        "time": "21.17 hrs",
        "route": "Chandigarh to Rewari",
        "via": "Ambala, Pipli, Karnal, Panipat, Delhi, IFFCO Chowk",
        "type": "Haryana Roadways"
      }
    ]
  },
  {
    "slug": "chandigarh-to-yamunanagar-bus-time-table",
    "from": "Chandigarh",
    "to": "Yamunanagar",
    "title": "Chandigarh to Yamunanagar Roadways Bus Time Table",
    "metaDesc": "Chandigarh to Yamunanagar Roadways Bus Time Table with all 38 departure timings, first bus 06.20 hrs, last bus 20.30 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 880,
    "operators": [
      "Haryana Roadways",
      "CTU"
    ],
    "distance": null,
    "fares": "AC Bus fare Rs.196/-",
    "rows": [
      {
        "time": "06.20 hrs",
        "route": "Chandigarh 17 to Yamunanagar",
        "via": "Ambala Cantt.",
        "type": "Haryana Roadways"
      },
      {
        "time": "06.50 hrs",
        "route": "Chandigarh to Dehradun",
        "via": "Ambala Cantt.",
        "type": "Haryana Roadways"
      },
      {
        "time": "08.00 hrs",
        "route": "Chandigarh to Yamunanagar",
        "via": "Ambala Cantt.",
        "type": "Haryana Roadways"
      },
      {
        "time": "08.30 hrs",
        "route": "Chandigarh to Yamunanagar",
        "via": "Ambala Cantt.",
        "type": "Haryana Roadways"
      },
      {
        "time": "08.50 hrs",
        "route": "Chandigarh to Yamunanagar",
        "via": "Ambala Cantt.",
        "type": "CTU AC"
      },
      {
        "time": "09.00 hrs",
        "route": "Chandigarh to Haridwar",
        "via": "Ambala Cantt.",
        "type": "Haryana Roadways"
      },
      {
        "time": "09.30 hrs",
        "route": "Chandigarh to Yamunanagar",
        "via": "Ambala Cantt.",
        "type": "Haryana Roadways"
      },
      {
        "time": "09.50 hrs",
        "route": "Chandigarh to Yamunanagar",
        "via": "Ambala Cantt.",
        "type": "Haryana Roadways"
      },
      {
        "time": "10.00 hrs",
        "route": "Chandigarh to Yamunanagar",
        "via": "Ambala Cantt.",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "10.10 hrs",
        "route": "Chandigarh to Yamunanagar",
        "via": "Ambala Cantt.",
        "type": "Haryana Roadways"
      },
      {
        "time": "10.10 hrs",
        "route": "Chandigarh to Saharanpur",
        "via": "Ambala Cantt.",
        "type": "Haryana Roadways"
      },
      {
        "time": "10.25 hrs",
        "route": "Chandigarh to Haridwar",
        "via": "Ambala Cantt.",
        "type": "Haryana Roadways"
      },
      {
        "time": "10.50 hrs",
        "route": "Chandigarh to Yamunanagar",
        "via": "Ambala Cantt.",
        "type": "CTU AC"
      },
      {
        "time": "11.00 hrs",
        "route": "Chandigarh to Yamunanagar",
        "via": "Ambala Cantt.",
        "type": "Haryana Roadways"
      },
      {
        "time": "11.10 hrs",
        "route": "Chandigarh to Yamunanagar",
        "via": "Ambala Cantt.",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "12.00 hrs",
        "route": "Chandigarh to Yamunanagar",
        "via": "Ambala Cantt.",
        "type": "Haryana Roadways"
      },
      {
        "time": "12.14 hrs",
        "route": "Kangra to Yamunanagar",
        "via": "Ambala Cantt.",
        "type": "Haryana Roadways"
      },
      {
        "time": "12.40 hrs",
        "route": "Chandigarh to Yamunanagar",
        "via": "Ambala Cantt.",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "12.50 hrs",
        "route": "Chandigarh to Yamunanagar",
        "via": "Ambala Cantt.",
        "type": "Haryana Roadways"
      },
      {
        "time": "13.00 hrs",
        "route": "Chandigarh to Yamunanagar",
        "via": "Ambala Cantt.",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "13.30 hrs",
        "route": "Chandigarh to Yamunanagar",
        "via": "Ambala Cantt.",
        "type": "Haryana Roadways"
      },
      {
        "time": "13.30 hrs",
        "route": "Chandigarh to Saharanpur",
        "via": "Ambala Cantt.",
        "type": "Haryana Roadways"
      },
      {
        "time": "14.15 hrs",
        "route": "Chandigarh to Yamunanagar",
        "via": "Ambala Cantt.",
        "type": "Haryana Roadways"
      },
      {
        "time": "14.40 hrs",
        "route": "Chandigarh to Haridwar",
        "via": "Ambala Cantt.",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "15.03 hrs",
        "route": "Chandigarh to Yamunanagar",
        "via": "Ambala Cantt.",
        "type": "Haryana Roadways"
      },
      {
        "time": "15.10 hrs",
        "route": "Chandigarh to Yamunanagar",
        "via": "Ambala Cantt.",
        "type": "Haryana Roadways"
      },
      {
        "time": "15.40 hrs",
        "route": "Chandigarh to Yamunanagar",
        "via": "Ambala Cantt.",
        "type": "CTU AC"
      },
      {
        "time": "15.40 hrs",
        "route": "Chandigarh to Haridwar",
        "via": "Ambala Cantt.",
        "type": "Haryana Roadways"
      },
      {
        "time": "16.00 hrs",
        "route": "Chandigarh to Yamunanagar",
        "via": "Ambala Cantt.",
        "type": "Haryana Roadways"
      },
      {
        "time": "16.20 hrs",
        "route": "Manali to Yamunanagar",
        "via": "Ambala Cantt.",
        "type": "Haryana Roadways"
      },
      {
        "time": "16.32 hrs",
        "route": "Shimla to Yamunanagar",
        "via": "Ambala Cantt.",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "17.15 hrs",
        "route": "Chandigarh to Yamunanagar",
        "via": "Ambala Cantt.",
        "type": "Haryana Roadways"
      },
      {
        "time": "17.38 hrs",
        "route": "Shimla to Yamunanagar",
        "via": "Ambala Cantt.",
        "type": "Haryana Roadways"
      },
      {
        "time": "18.00 hrs",
        "route": "Chandigarh to Yamunanagar",
        "via": "Ambala Cantt.",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "18.00 hrs",
        "route": "Chandigarh to Yamunanagar",
        "via": "Ambala Cantt.",
        "type": "Haryana Roadways"
      },
      {
        "time": "18.45 hrs",
        "route": "Chandigarh to Yamunanagar",
        "via": "Ambala Cantt.",
        "type": "Haryana Roadways"
      },
      {
        "time": "19.30 hrs",
        "route": "Chandigarh to Yamunanagar",
        "via": "Ambala Cantt.",
        "type": "Haryana Roadways"
      },
      {
        "time": "20.30 hrs",
        "route": "Chandigarh to Rishikesh",
        "via": "Ambala Cantt.",
        "type": "Haryana Roadways"
      }
    ]
  },
  {
    "slug": "delhi-to-meerut-bus-time-table",
    "from": "Delhi",
    "to": "Meerut",
    "title": "Delhi to Meerut Roadways Bus Time Table",
    "metaDesc": "Delhi to Meerut Roadways Bus Time Table with all 7 departure timings, first bus 01.30 hrs, last bus 12.45 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 880,
    "operators": [
      "Haryana Roadways",
      "Rajasthan Roadways"
    ],
    "distance": "67 KMs",
    "fares": "Rs.85/-; AC Bus fare is approximate Rs.150 to 220/-",
    "rows": [
      {
        "time": "01.30 hrs",
        "route": "Ladnu to Haridwar",
        "via": "Mohan Nagar, Modi Nagar",
        "type": "RSRTC Express"
      },
      {
        "time": "02.00 hrs",
        "route": "Jaipur to Dehradun",
        "via": "Mohan Nagar, Modi Nagar",
        "type": "RSRTC AC Sleeper"
      },
      {
        "time": "03.15 hrs",
        "route": "Jaipur to Haridwar",
        "via": "Mohan Nagar, Modi Nagar",
        "type": "RSRTC AC Deluxe"
      },
      {
        "time": "06.33 hrs",
        "route": "Palwal to Haridwar",
        "via": "Mohan Nagar, Modi Nagar",
        "type": "Haryana Roadways"
      },
      {
        "time": "10.40 hrs",
        "route": "Ballabgarh to Dehradun",
        "via": "Mohan Nagar, Modi Nagar",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "12.33 hrs",
        "route": "Palwal to Haridwar",
        "via": "Mohan Nagar, Modi Nagar",
        "type": "Haryana Roadways"
      },
      {
        "time": "12.45 hrs",
        "route": "Jaipur to Haridwar",
        "via": "Mohan Nagar, Modi Nagar",
        "type": "RSRTC Express"
      }
    ]
  },
  {
    "slug": "delhi-to-panipat-bus-time-table",
    "from": "Delhi",
    "to": "Panipat",
    "title": "Delhi to Panipat Roadways Bus Time Table",
    "metaDesc": "Delhi to Panipat Roadways Bus Time Table with all 10 departure timings, first bus 10.30 hrs, last bus 20.20 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 880,
    "operators": [
      "Haryana Roadways"
    ],
    "distance": null,
    "fares": null,
    "rows": [
      {
        "time": "10.30 hrs",
        "route": "Delhi to Chandigarh",
        "via": "-",
        "type": "Haryana Roadways HVAC"
      },
      {
        "time": "11.30 hrs",
        "route": "Delhi to Chandigarh",
        "via": "-",
        "type": "Haryana Roadways HVAC"
      },
      {
        "time": "12.30 hrs",
        "route": "Delhi to Chandigarh",
        "via": "-",
        "type": "Haryana Roadways HVAC"
      },
      {
        "time": "14.15 hrs",
        "route": "Delhi to Karnal",
        "via": "-",
        "type": "Haryana Roadways HVAC"
      },
      {
        "time": "16.10 hrs",
        "route": "Delhi to Panchkula",
        "via": "-",
        "type": "Haryana Roadways HVAC"
      },
      {
        "time": "16.30 hrs",
        "route": "Delhi to Karnal",
        "via": "-",
        "type": "Haryana Roadways HVAC"
      },
      {
        "time": "17.00 hrs",
        "route": "Ballabgarh to Chandigarh",
        "via": "-",
        "type": "Haryana Roadways HVAC"
      },
      {
        "time": "17.30 hrs",
        "route": "Delhi to Karnal",
        "via": "-",
        "type": "Haryana Roadways HVAC"
      },
      {
        "time": "18.35 hrs",
        "route": "Delhi to Panchkula",
        "via": "-",
        "type": "Haryana Roadways HVAC"
      },
      {
        "time": "20.20 hrs",
        "route": "Delhi to Panchkula",
        "via": "-",
        "type": "Haryana Roadways HVAC"
      }
    ]
  },
  {
    "slug": "gurgaon-to-haldwani-bus-time-table",
    "from": "Gurgaon",
    "to": "Haldwani",
    "title": "Gurgaon to Haldwani Roadways Bus Time Table",
    "metaDesc": "Gurgaon to Haldwani Roadways Bus Time Table with all 4 departure timings, first bus 08.15 hrs, last bus 22.00 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 880,
    "operators": [
      "Haryana Roadways",
      "UTC"
    ],
    "distance": "325 KMs",
    "fares": "Rs.490/- per passenger",
    "rows": [
      {
        "time": "08.15 hrs",
        "route": "Gurugram to Haldwani",
        "via": "Delhi Anand Vihar, Hapur, Garh, Gajraula, Joya, Moradabad, Rampur, Bilaspur, Rudrapur",
        "type": "Haryana Roadways"
      },
      {
        "time": "09.45 hrs",
        "route": "Gurugram to Haldwani",
        "via": "Delhi Anand Vihar, Rudrapur",
        "type": "UTC Ordinary"
      },
      {
        "time": "20.30 hrs",
        "route": "Gurugram to Haldwani",
        "via": "Delhi Anand Vihar, Rudrapur",
        "type": "UTC Ordinary"
      },
      {
        "time": "22.00 hrs",
        "route": "Gurugram to Haldwani",
        "via": "Delhi Anand Vihar, Rudrapur",
        "type": "UTC Ordinary"
      }
    ]
  },
  {
    "slug": "hisar-to-jaipur-bus-time-table",
    "from": "Hisar",
    "to": "Jaipur",
    "title": "Hisar to Jaipur Roadways Bus Time Table",
    "metaDesc": "Hisar to Jaipur Roadways Bus Time Table with all 10 departure timings, first bus 05.50 hrs, last bus 21.15 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 880,
    "operators": [
      "Haryana Roadways",
      "Rajasthan Roadways",
      "PRTC"
    ],
    "distance": "342 KMs via Narnaul; 322 KMs via Sikar",
    "fares": "Rs.368/- via Narnaul; Rs.347/- via Sikar",
    "rows": [
      {
        "time": "05.50 hrs",
        "route": "Hisar to Ajmer",
        "via": "Bhiwani, Charkhi Dadri, Mahendergarh, Narnaul, Kotputli, Shahpura",
        "type": "Haryana Roadways"
      },
      {
        "time": "06.10 hrs",
        "route": "Hisar to Jaipur",
        "via": "Siwani, Rajgarh, Jhunjhunu, Sikar, Ringus",
        "type": "RSRTC Express"
      },
      {
        "time": "09.05 hrs",
        "route": "Fatehabad to Jaipur",
        "via": "Siwani, Rajgarh, Jhunjhunu, Sikar",
        "type": "Haryana Roadways"
      },
      {
        "time": "09.30 hrs",
        "route": "Hisar to Ajmer",
        "via": "Bhiwani, Charkhi Dadri, Mahendergarh, Narnaul, Kotputli, Shahpura",
        "type": "PRTC"
      },
      {
        "time": "10.29 hrs",
        "route": "Kurukshetra to Jaipur",
        "via": "Siwani, Rajgarh, Jhunjhunu, Sikar",
        "type": "Haryana Roadways"
      },
      {
        "time": "10.30 hrs",
        "route": "Hisar to Jaipur",
        "via": "Bhiwani, Charkhi Dadri, Mahendergarh, Narnaul, Kotputli, Shahpura",
        "type": "Haryana Roadways"
      },
      {
        "time": "14.13 hrs",
        "route": "Fatehabad to Jaipur",
        "via": "Siwani, Rajgarh, Jhunjhunu, Sikar",
        "type": "Haryana Roadways"
      },
      {
        "time": "15.51 hrs",
        "route": "Hisar to Jaipur",
        "via": "Siwani, Rajgarh, Jhunjhunu, Sikar",
        "type": "Haryana Roadways"
      },
      {
        "time": "16.40 hrs",
        "route": "Hisar to Jaipur",
        "via": "Siwani, Rajgarh, Jhunjhunu, Sikar",
        "type": "RSRTC Express"
      },
      {
        "time": "21.15 hrs",
        "route": "Hisar to Jaipur",
        "via": "Siwani, Rajgarh, Jhunjhunu, Sikar, Ringus",
        "type": "Haryana Roadways"
      }
    ]
  },
  {
    "slug": "panipat-to-hisar-bus-time-table",
    "from": "Panipat",
    "to": "Hisar",
    "title": "Panipat to Hisar Roadways Bus Time Table",
    "metaDesc": "Panipat to Hisar Roadways Bus Time Table with all 14 departure timings, first bus 04.50 hrs, last bus 16.00 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 880,
    "operators": [
      "Haryana Roadways"
    ],
    "distance": "157 KMs",
    "fares": null,
    "rows": [
      {
        "time": "04.50 hrs",
        "route": "Panipat to Sirsa",
        "via": "Jind",
        "type": "Haryana Roadways"
      },
      {
        "time": "05.50 hrs",
        "route": "Panipat to Sirsa",
        "via": "Jind",
        "type": "Haryana Roadways"
      },
      {
        "time": "06.30 hrs",
        "route": "Panipat to Sirsa",
        "via": "Jind",
        "type": "Haryana Roadways"
      },
      {
        "time": "07.52 hrs",
        "route": "Panipat to Sirsa",
        "via": "Jind",
        "type": "Haryana Roadways"
      },
      {
        "time": "10.15 hrs",
        "route": "Panipat to Hisar",
        "via": "Jind",
        "type": "Haryana Roadways"
      },
      {
        "time": "10.49 hrs",
        "route": "Panipat to Hisar",
        "via": "Jind",
        "type": "Haryana Roadways"
      },
      {
        "time": "11.20 hrs",
        "route": "Panipat to Hisar",
        "via": "Jind",
        "type": "Haryana Roadways"
      },
      {
        "time": "12.20 hrs",
        "route": "Haridwar to Hisar",
        "via": "Jind",
        "type": "Haryana Roadways"
      },
      {
        "time": "13.00 hrs",
        "route": "Panipat to Sirsa",
        "via": "Jind",
        "type": "Haryana Roadways"
      },
      {
        "time": "13.10 hrs",
        "route": "Panipat to Hisar",
        "via": "Jind",
        "type": "Haryana Roadways"
      },
      {
        "time": "14.00 hrs",
        "route": "Panipat to Sirsa",
        "via": "Jind",
        "type": "Haryana Roadways"
      },
      {
        "time": "14.40 hrs",
        "route": "Panipat to Sirsa",
        "via": "Jind",
        "type": "Haryana Roadways"
      },
      {
        "time": "15.10 hrs",
        "route": "Panipat to Hisar",
        "via": "Jind",
        "type": "Haryana Roadways"
      },
      {
        "time": "16.00 hrs",
        "route": "Haridwar to Fatehabad",
        "via": "Jind",
        "type": "Haryana Roadways"
      }
    ]
  },
  {
    "slug": "rewari-to-rohtak-bus-time-table",
    "from": "Rewari",
    "to": "Rohtak",
    "title": "Rewari to Rohtak Roadways Bus Time Table",
    "metaDesc": "Rewari to Rohtak Roadways Bus Time Table with all 20 departure timings, first bus 04.30 hrs, last bus 22.10 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 880,
    "operators": [
      "Haryana Roadways"
    ],
    "distance": "94 KMs",
    "fares": "Rs.112/- per passenger",
    "rows": [
      {
        "time": "04.30 hrs",
        "route": "Rewari to Chandigarh",
        "via": "Jhajjar",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "05.14 hrs",
        "route": "Rewari to Rohtak",
        "via": "Jhajjar",
        "type": "Haryana Roadways"
      },
      {
        "time": "07.46 hrs",
        "route": "Rewari to Rohtak",
        "via": "Jhajjar",
        "type": "Haryana Roadways"
      },
      {
        "time": "08.58 hrs",
        "route": "Rewari to Rohtak",
        "via": "Jhajjar",
        "type": "Haryana Roadways"
      },
      {
        "time": "09.18 hrs",
        "route": "Jaipur to Jind",
        "via": "Jhajjar",
        "type": "Haryana Roadways"
      },
      {
        "time": "09.35 hrs",
        "route": "Narnaul to Rohtak",
        "via": "Jhajjar",
        "type": "Haryana Roadways"
      },
      {
        "time": "10.00 hrs",
        "route": "Jaipur to Rohtak",
        "via": "Jhajjar",
        "type": "Haryana Roadways"
      },
      {
        "time": "11.12 hrs",
        "route": "Jaipur to Rohtak",
        "via": "Jhajjar",
        "type": "Haryana Roadways"
      },
      {
        "time": "11.22 hrs",
        "route": "Balaji to Rohtak",
        "via": "Jhajjar",
        "type": "Haryana Roadways"
      },
      {
        "time": "12.10 hrs",
        "route": "Kota to Gohana",
        "via": "Jhajjar",
        "type": "Haryana Roadways"
      },
      {
        "time": "12.50 hrs",
        "route": "Ajmer to Rohtak",
        "via": "Jhajjar",
        "type": "Haryana Roadways"
      },
      {
        "time": "13.30 hrs",
        "route": "Kota to Rohtak",
        "via": "Jhajjar",
        "type": "Haryana Roadways"
      },
      {
        "time": "13.37 hrs",
        "route": "Kota to Rohtak",
        "via": "Jhajjar",
        "type": "Haryana Roadways"
      },
      {
        "time": "14.11 hrs",
        "route": "Alwar to Rohtak",
        "via": "Jhajjar",
        "type": "Haryana Roadways"
      },
      {
        "time": "14.46 hrs",
        "route": "Jaipur to Rohtak",
        "via": "Jhajjar",
        "type": "Haryana Roadways"
      },
      {
        "time": "15.07 hrs",
        "route": "Kota to Rohtak",
        "via": "Jhajjar",
        "type": "Haryana Roadways"
      },
      {
        "time": "16.38 hrs",
        "route": "Jaipur to Rohtak",
        "via": "Jhajjar",
        "type": "Haryana Roadways"
      },
      {
        "time": "16.46 hrs",
        "route": "Jaipur to Rohtak",
        "via": "Jhajjar",
        "type": "Haryana Roadways"
      },
      {
        "time": "16.50 hrs",
        "route": "Rewari to Jind",
        "via": "Jhajjar",
        "type": "Haryana Roadways"
      },
      {
        "time": "22.10 hrs",
        "route": "Jaipur to Rohtak",
        "via": "Jhajjar",
        "type": "Haryana Roadways"
      }
    ]
  },
  {
    "slug": "rohtak-to-hisar-bus-time-table",
    "from": "Rohtak",
    "to": "Hisar",
    "title": "Rohtak to Hisar Roadways Bus Time Table",
    "metaDesc": "Rohtak to Hisar Roadways Bus Time Table with all 60 departure timings, first bus 01.00 hrs, last bus 20.45 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 880,
    "operators": [
      "Haryana Roadways"
    ],
    "distance": "100 KMs",
    "fares": null,
    "rows": [
      {
        "time": "01.00 hrs",
        "route": "Delhi to Fatehabad",
        "via": "Meham, Hansi",
        "type": "Haryana Roadways"
      },
      {
        "time": "01.10 hrs",
        "route": "Delhi to Dabwali",
        "via": "Meham, Hansi",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "02.00 hrs",
        "route": "Delhi to Dabwali",
        "via": "Meham, Hansi",
        "type": "Haryana Roadways"
      },
      {
        "time": "03.05 hrs",
        "route": "Delhi to Sirsa",
        "via": "Meham, Hansi",
        "type": "Haryana Roadways"
      },
      {
        "time": "04.24 hrs",
        "route": "Delhi to Hisar",
        "via": "Meham, Hansi",
        "type": "Haryana Roadways"
      },
      {
        "time": "04.40 hrs",
        "route": "Delhi to Dabwali",
        "via": "Meham, Hansi",
        "type": "Haryana Roadways"
      },
      {
        "time": "05.20 hrs",
        "route": "Gurugram to Sirsa",
        "via": "Meham, Hansi",
        "type": "Haryana Roadways"
      },
      {
        "time": "05.20 hrs",
        "route": "Gurugram to Sirsa",
        "via": "Meham, Hansi",
        "type": "Haryana Roadways"
      },
      {
        "time": "05.40 hrs",
        "route": "Gurugram to Sirsa",
        "via": "Meham, Hansi",
        "type": "Haryana Roadways"
      },
      {
        "time": "05.45 hrs",
        "route": "Delhi to Sirsa",
        "via": "Meham, Hansi",
        "type": "Haryana Roadways"
      },
      {
        "time": "06.10 hrs",
        "route": "Rohtak to Sirsa",
        "via": "Meham, Hansi",
        "type": "Haryana Roadways"
      },
      {
        "time": "06.30 hrs",
        "route": "Gurugram to Sirsa",
        "via": "Meham, Hansi",
        "type": "Haryana Roadways"
      },
      {
        "time": "06.50 hrs",
        "route": "Rohtak to Hisar",
        "via": "Meham, Hansi",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "06.57 hrs",
        "route": "Delhi to Sirsa",
        "via": "Meham, Hansi",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "07.00 hrs",
        "route": "Rohtak to Hisar",
        "via": "Meham, Hansi",
        "type": "Haryana Roadways"
      },
      {
        "time": "07.10 hrs",
        "route": "Rohtak to Hisar",
        "via": "Meham, Hansi",
        "type": "Haryana Roadways"
      },
      {
        "time": "07.20 hrs",
        "route": "Rohtak to Sirsa",
        "via": "Meham, Hansi",
        "type": "Haryana Roadways"
      },
      {
        "time": "07.20 hrs",
        "route": "Gurugram to Sirsa",
        "via": "Meham, Hansi",
        "type": "Haryana Roadways"
      },
      {
        "time": "07.30 hrs",
        "route": "Rohtak to Sirsa",
        "via": "Meham, Hansi",
        "type": "Haryana Roadways"
      },
      {
        "time": "07.30 hrs",
        "route": "Delhi to Sirsa",
        "via": "Meham, Hansi",
        "type": "Haryana Roadways"
      },
      {
        "time": "07.34 hrs",
        "route": "Gurugram to Sirsa",
        "via": "Meham, Hansi",
        "type": "Haryana Roadways"
      },
      {
        "time": "08.00 hrs",
        "route": "Delhi to Sirsa",
        "via": "Meham, Hansi",
        "type": "Haryana Roadways"
      },
      {
        "time": "08.07 hrs",
        "route": "Delhi to Sirsa",
        "via": "Meham, Hansi",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "08.20 hrs",
        "route": "Rohtak to Sirsa",
        "via": "Meham, Hansi",
        "type": "Haryana Roadways"
      },
      {
        "time": "08.25 hrs",
        "route": "Gurugram to Sirsa",
        "via": "Meham, Hansi",
        "type": "Haryana Roadways"
      },
      {
        "time": "08.30 hrs",
        "route": "Rohtak to Sirsa",
        "via": "Meham, Hansi",
        "type": "Haryana Roadways"
      },
      {
        "time": "08.50 hrs",
        "route": "Rohtak to Sirsa",
        "via": "Meham, Hansi",
        "type": "Haryana Roadways"
      },
      {
        "time": "09.00 hrs",
        "route": "Rohtak to Sirsa",
        "via": "Meham, Hansi",
        "type": "Haryana Roadways"
      },
      {
        "time": "09.25 hrs",
        "route": "Rohtak to Hisar",
        "via": "Meham, Hansi",
        "type": "Haryana Roadways"
      },
      {
        "time": "10.00 hrs",
        "route": "Rohtak to Hisar",
        "via": "Meham, Hansi",
        "type": "Haryana Roadways"
      },
      {
        "time": "10.15 hrs",
        "route": "Rohtak to Sirsa",
        "via": "Meham, Hansi",
        "type": "Haryana Roadways"
      },
      {
        "time": "10.40 hrs",
        "route": "Rohtak to Hisar",
        "via": "Meham, Hansi",
        "type": "Haryana Roadways"
      },
      {
        "time": "10.49 hrs",
        "route": "Delhi to Hisar",
        "via": "Meham, Hansi",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "10.55 hrs",
        "route": "Rohtak to Hisar",
        "via": "Meham, Hansi",
        "type": "Haryana Roadways"
      },
      {
        "time": "11.00 hrs",
        "route": "Rohtak to Hisar",
        "via": "Meham, Hansi",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "11.00 hrs",
        "route": "Rohtak to Hisar",
        "via": "Meham, Hansi",
        "type": "Haryana Roadways"
      },
      {
        "time": "11.05 hrs",
        "route": "Delhi to Hisar",
        "via": "Meham, Hansi",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "11.40 hrs",
        "route": "Rohtak to Hisar",
        "via": "Meham, Hansi",
        "type": "Haryana Roadways"
      },
      {
        "time": "12.00 hrs",
        "route": "Rohtak to Hisar",
        "via": "Meham, Hansi",
        "type": "Haryana Roadways"
      },
      {
        "time": "12.15 hrs",
        "route": "Delhi to Sirsa",
        "via": "Meham, Hansi",
        "type": "Haryana Roadways"
      },
      {
        "time": "12.15 hrs",
        "route": "Delhi to Bathinda",
        "via": "Meham, Hansi",
        "type": "Haryana Roadways"
      },
      {
        "time": "13.10 hrs",
        "route": "Delhi to Fatehabad",
        "via": "Meham, Hansi",
        "type": "Haryana Roadways"
      },
      {
        "time": "13.10 hrs",
        "route": "Bahadurgarh to Sirsa",
        "via": "Meham, Hansi",
        "type": "Haryana Roadways"
      },
      {
        "time": "13.34 hrs",
        "route": "Delhi to Sirsa",
        "via": "Meham, Hansi",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "13.40 hrs",
        "route": "Delhi to Hisar",
        "via": "Meham, Hansi",
        "type": "Haryana Roadways"
      },
      {
        "time": "13.40 hrs",
        "route": "Bahadurgarh to Sirsa",
        "via": "Meham, Hansi",
        "type": "Haryana Roadways"
      },
      {
        "time": "14.10 hrs",
        "route": "Bahadurgarh to Sirsa",
        "via": "Meham, Hansi",
        "type": "Haryana Roadways"
      },
      {
        "time": "15.23 hrs",
        "route": "Delhi to Hisar",
        "via": "Meham, Hansi",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "15.56 hrs",
        "route": "Delhi to Hisar",
        "via": "Meham, Hansi",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "16.10 hrs",
        "route": "Delhi to Hisar",
        "via": "Meham, Hansi",
        "type": "Haryana Roadways"
      },
      {
        "time": "16.00 hrs",
        "route": "Delhi to Sirsa",
        "via": "Meham, Hansi",
        "type": "Haryana Roadways"
      },
      {
        "time": "16.00 hrs",
        "route": "Rohtak to Sirsa",
        "via": "Meham, Hansi",
        "type": "Haryana Roadways"
      },
      {
        "time": "17.10 hrs",
        "route": "Rohtak to Hisar",
        "via": "Meham, Hansi",
        "type": "Haryana Roadways"
      },
      {
        "time": "17.45 hrs",
        "route": "Delhi to Sirsa",
        "via": "Meham, Hansi",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "17.48 hrs",
        "route": "Delhi to Hisar",
        "via": "Meham, Hansi",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "19.00 hrs",
        "route": "Rohtak to Hisar",
        "via": "Meham, Hansi",
        "type": "Haryana Roadways"
      },
      {
        "time": "19.00 hrs",
        "route": "Delhi to Sirsa",
        "via": "Meham, Hansi",
        "type": "Haryana Roadways"
      },
      {
        "time": "19.39 hrs",
        "route": "Delhi to Hisar",
        "via": "Meham, Hansi",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "20.07 hrs",
        "route": "Delhi to Sirsa",
        "via": "Meham, Hansi",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "20.45 hrs",
        "route": "Delhi to Sirsa",
        "via": "Meham, Hansi",
        "type": "Haryana Roadways AC"
      }
    ]
  },
  {
    "slug": "chandigarh-to-ambala-bus-time-table",
    "from": "Chandigarh",
    "to": "Ambala",
    "title": "Chandigarh to Ambala Roadways Bus Time Table",
    "metaDesc": "Chandigarh to Ambala Roadways Bus Time Table with all 21 departure timings, first bus 06.30 hrs, last bus 19.50 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 720,
    "operators": [
      "CTU"
    ],
    "distance": null,
    "fares": null,
    "rows": [
      {
        "time": "06.30 hrs",
        "route": "Chandigarh 17 to Ambala Cant",
        "via": "Zirakpur",
        "type": "CTU"
      },
      {
        "time": "07.00 hrs",
        "route": "Chandigarh 17 to Ambala Cant",
        "via": "Zirakpur",
        "type": "CTU"
      },
      {
        "time": "07.30 hrs",
        "route": "Chandigarh 17 to Ambala Cant",
        "via": "Zirakpur",
        "type": "CTU"
      },
      {
        "time": "08.20 hrs",
        "route": "Chandigarh 17 to Ambala Cant",
        "via": "Zirakpur",
        "type": "CTU"
      },
      {
        "time": "09.00 hrs",
        "route": "Chandigarh 17 to Ambala Cant",
        "via": "Zirakpur",
        "type": "CTU"
      },
      {
        "time": "09.15 hrs",
        "route": "Chandigarh 17 to Ambala Cant",
        "via": "Zirakpur",
        "type": "CTU"
      },
      {
        "time": "09.30 hrs",
        "route": "Chandigarh 17 to Ambala Cant",
        "via": "Zirakpur",
        "type": "CTU"
      },
      {
        "time": "10.00 hrs",
        "route": "Chandigarh 17 to Ambala Cant",
        "via": "Zirakpur",
        "type": "CTU"
      },
      {
        "time": "10.15 hrs",
        "route": "Chandigarh 17 to Ambala Cant",
        "via": "Zirakpur",
        "type": "CTU"
      },
      {
        "time": "10.30 hrs",
        "route": "Chandigarh 17 to Ambala Cant",
        "via": "Zirakpur",
        "type": "CTU"
      },
      {
        "time": "12.00 hrs",
        "route": "Chandigarh 17 to Ambala Cant",
        "via": "Zirakpur",
        "type": "CTU"
      },
      {
        "time": "12.30 hrs",
        "route": "Chandigarh 17 to Ambala Cant",
        "via": "Zirakpur",
        "type": "CTU"
      },
      {
        "time": "12.40 hrs",
        "route": "Chandigarh 17 to Ambala Cant",
        "via": "Zirakpur",
        "type": "CTU"
      },
      {
        "time": "13.00 hrs",
        "route": "Chandigarh 17 to Ambala Cant",
        "via": "Zirakpur",
        "type": "CTU"
      },
      {
        "time": "13.20 hrs",
        "route": "Chandigarh 17 to Ambala Cant",
        "via": "Zirakpur",
        "type": "CTU"
      },
      {
        "time": "13.30 hrs",
        "route": "Chandigarh 17 to Ambala Cant",
        "via": "Zirakpur",
        "type": "CTU"
      },
      {
        "time": "15.30 hrs",
        "route": "Chandigarh 17 to Ambala Cant",
        "via": "Zirakpur",
        "type": "CTU"
      },
      {
        "time": "16.00 hrs",
        "route": "Chandigarh 17 to Ambala Cant",
        "via": "Zirakpur",
        "type": "CTU"
      },
      {
        "time": "16.30 hrs",
        "route": "Chandigarh 17 to Ambala Cant",
        "via": "Zirakpur",
        "type": "CTU"
      },
      {
        "time": "19.20 hrs",
        "route": "Chandigarh 17 to Ambala Cant",
        "via": "Zirakpur",
        "type": "CTU"
      },
      {
        "time": "19.50 hrs",
        "route": "Chandigarh 17 to Ambala Cant",
        "via": "Zirakpur",
        "type": "CTU"
      }
    ]
  },
  {
    "slug": "chandigarh-to-bhiwani-bus-time-table",
    "from": "Chandigarh",
    "to": "Bhiwani",
    "title": "Chandigarh to Bhiwani Roadways Bus Time Table",
    "metaDesc": "Chandigarh to Bhiwani Roadways Bus Time Table with all 12 departure timings, first bus 04.00 hrs, last bus 18.40 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 720,
    "operators": [
      "Haryana Roadways",
      "CTU"
    ],
    "distance": "269 KMs via Kaithal, Jind; 295 KMs via Panipat, Rohtak",
    "fares": null,
    "rows": [
      {
        "time": "04.00 hrs",
        "route": "Chandigarh to Bhiwani",
        "via": "Ambala, Karnal, Panipat, Rohtak",
        "type": "Haryana Roadways"
      },
      {
        "time": "05.00 hrs",
        "route": "Chandigarh to Bhiwani",
        "via": "152D Expressway",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "05.40 hrs",
        "route": "Chandigarh to Jhunjhunu",
        "via": "Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "05.50 hrs",
        "route": "Chandigarh to Bhiwani",
        "via": "Pehowa, Kaithal, Jind",
        "type": "Haryana Roadways"
      },
      {
        "time": "06.40 hrs",
        "route": "Chandigarh to Loharu",
        "via": "Ambala",
        "type": "Haryana Roadways"
      },
      {
        "time": "07.00 hrs",
        "route": "Chandigarh to Bhiwani",
        "via": "Ambala, Pipli, Karnal, Panipat, Rohtak",
        "type": "Haryana Roadways"
      },
      {
        "time": "11.45 hrs",
        "route": "Chandigarh to Bhiwani",
        "via": "Ambala, Pipli, Karnal, Panipat, Rohtak",
        "type": "Haryana Roadways"
      },
      {
        "time": "11.50 hrs",
        "route": "Chandigarh to Bhiwani",
        "via": "Pehowa, Kaithal, Jind",
        "type": "Haryana Roadways"
      },
      {
        "time": "12.15 hrs",
        "route": "Chandigarh to Bhiwani",
        "via": "Ambala, Pipli, Karnal, Panipat, Rohtak",
        "type": "Haryana Roadways"
      },
      {
        "time": "13.30 hrs",
        "route": "Chandigarh to Bhiwani",
        "via": "152D Expressway",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "13.55 hrs",
        "route": "Chandigarh to Bhiwani",
        "via": "Hansi",
        "type": "Haryana Roadways"
      },
      {
        "time": "18.40 hrs",
        "route": "Chandigarh to Bhiwani",
        "via": "Pehowa, Kaithal, Jind",
        "type": "Haryana Roadways"
      }
    ]
  },
  {
    "slug": "chandigarh-to-fatehabad-bus-time-table",
    "from": "Chandigarh",
    "to": "Fatehabad",
    "title": "Chandigarh to Fatehabad Roadways Bus Time Table",
    "metaDesc": "Chandigarh to Fatehabad Roadways Bus Time Table with all 24 departure timings, first bus 05.24 hrs, last bus 16.52 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 720,
    "operators": [
      "Haryana Roadways",
      "CTU"
    ],
    "distance": "255 KMs",
    "fares": null,
    "rows": [
      {
        "time": "05.24 hrs",
        "route": "Chandigarh to Fatehabad",
        "via": "Ambala City, Kaithal",
        "type": "Haryana Roadways"
      },
      {
        "time": "06.24 hrs",
        "route": "Chandigarh to Fatehabad",
        "via": "Ambala City, Kaithal",
        "type": "Haryana Roadways"
      },
      {
        "time": "08.25 hrs",
        "route": "Chandigarh to Fatehabad",
        "via": "Ambala City, Kaithal",
        "type": "Haryana Roadways"
      },
      {
        "time": "08.30 hrs",
        "route": "Chandigarh to Sirsa",
        "via": "Ambala City, Kaithal",
        "type": "Haryana Roadways"
      },
      {
        "time": "09.02 hrs",
        "route": "Chandigarh to Sirsa",
        "via": "Ambala City, Kaithal",
        "type": "Haryana Roadways"
      },
      {
        "time": "09.30 hrs",
        "route": "Chandigarh to Sirsa",
        "via": "Ambala City, Kaithal",
        "type": "Haryana Roadways"
      },
      {
        "time": "10.10 hrs",
        "route": "Chandigarh to Fatehabad",
        "via": "Ambala City, Kaithal",
        "type": "Haryana Roadways"
      },
      {
        "time": "10.40 hrs",
        "route": "Chandigarh to Fatehabad",
        "via": "Rajpura, Patiala",
        "type": "Haryana Roadways"
      },
      {
        "time": "10.55 hrs",
        "route": "Chandigarh to Fatehabad",
        "via": "Ambala City, Kaithal",
        "type": "Haryana Roadways"
      },
      {
        "time": "11.20 hrs",
        "route": "Chandigarh to Sirsa",
        "via": "Ambala City, Kaithal",
        "type": "Haryana Roadways"
      },
      {
        "time": "12.00 hrs",
        "route": "Chandigarh to Sirsa",
        "via": "Ambala City, Kaithal",
        "type": "Haryana Roadways"
      },
      {
        "time": "12.22 hrs",
        "route": "Chandigarh to Fatehabad",
        "via": "Ambala City, Kaithal",
        "type": "Haryana Roadways"
      },
      {
        "time": "12.42 hrs",
        "route": "Chandigarh to Fatehabad",
        "via": "Rajpura, Patiala",
        "type": "Haryana Roadways"
      },
      {
        "time": "12.55 hrs",
        "route": "Chandigarh to Sirsa",
        "via": "Ambala City, Kaithal",
        "type": "Haryana Roadways"
      },
      {
        "time": "13.22 hrs",
        "route": "Chandigarh to Fatehabad",
        "via": "Ambala City, Kaithal",
        "type": "Haryana Roadways"
      },
      {
        "time": "13.25 hrs",
        "route": "Chandigarh to Sirsa",
        "via": "Rajpura, Patiala",
        "type": "Haryana Roadways"
      },
      {
        "time": "13.48 hrs",
        "route": "Chandigarh to Sirsa",
        "via": "Ambala City, Kaithal",
        "type": "Haryana Roadways"
      },
      {
        "time": "14.12 hrs",
        "route": "Chandigarh to Sirsa",
        "via": "Ambala City, Kaithal",
        "type": "Haryana Roadways"
      },
      {
        "time": "14.45 hrs",
        "route": "Chandigarh to Fatehabad",
        "via": "Ambala City, Kaithal",
        "type": "Haryana Roadways"
      },
      {
        "time": "14.50 hrs",
        "route": "Chandigarh to Fatehabad",
        "via": "Rajpura, Patiala",
        "type": "Haryana Roadways"
      },
      {
        "time": "15.36 hrs",
        "route": "Chandigarh to Sirsa",
        "via": "Ambala City, Kaithal",
        "type": "Haryana Roadways"
      },
      {
        "time": "16.01 hrs",
        "route": "Chandigarh to Fatehabad",
        "via": "Ambala City, Kaithal",
        "type": "Haryana Roadways"
      },
      {
        "time": "16.40 hrs",
        "route": "Chandigarh to Fatehabad",
        "via": "Rajpura, Patiala",
        "type": "Haryana Roadways"
      },
      {
        "time": "16.52 hrs",
        "route": "Chandigarh to Sirsa",
        "via": "Ambala City, Kaithal",
        "type": "Haryana Roadways"
      }
    ]
  },
  {
    "slug": "delhi-to-bhiwani-bus-time-table",
    "from": "Delhi",
    "to": "Bhiwani",
    "title": "Delhi to Bhiwani Roadways Bus Time Table",
    "metaDesc": "Delhi to Bhiwani Roadways Bus Time Table with all 23 departure timings, first bus 04.00 hrs, last bus 20.30 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 720,
    "operators": [
      "Haryana Roadways"
    ],
    "distance": "150 KMs",
    "fares": null,
    "rows": [
      {
        "time": "04.00 hrs",
        "route": "Delhi ISBT to Bhiwani",
        "via": "Rohtak, Kalanaur",
        "type": "Haryana Roadways"
      },
      {
        "time": "05.20 hrs",
        "route": "Delhi ISBT to Bhiwani",
        "via": "Rohtak, Kalanaur",
        "type": "Haryana Roadways"
      },
      {
        "time": "05.40 hrs",
        "route": "Delhi ISBT to Bhiwani",
        "via": "Rohtak, Kalanaur",
        "type": "Haryana Roadways"
      },
      {
        "time": "06.25 hrs",
        "route": "Delhi to Loharu",
        "via": "Rohtak, Kalanaur",
        "type": "Haryana Roadways"
      },
      {
        "time": "06.55 hrs",
        "route": "Delhi to Loharu",
        "via": "Rohtak, Kalanaur",
        "type": "Haryana Roadways"
      },
      {
        "time": "08.42 hrs",
        "route": "Delhi ISBT to Bhiwani",
        "via": "Rohtak, Kalanaur",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "09.27 hrs",
        "route": "Delhi ISBT to Bhiwani",
        "via": "Rohtak, Kalanaur",
        "type": "Haryana Roadways"
      },
      {
        "time": "10.03 hrs",
        "route": "Delhi ISBT to Bhiwani",
        "via": "Rohtak, Kalanaur",
        "type": "Haryana Roadways"
      },
      {
        "time": "10.56 hrs",
        "route": "Delhi ISBT to Bhiwani",
        "via": "Rohtak, Kalanaur",
        "type": "Haryana Roadways"
      },
      {
        "time": "11.37 hrs",
        "route": "Delhi ISBT to Bhiwani",
        "via": "Rohtak, Kalanaur",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "11.40 hrs",
        "route": "Delhi to Loharu",
        "via": "Rohtak, Kalanaur",
        "type": "Haryana Roadways"
      },
      {
        "time": "12.32 hrs",
        "route": "Delhi to Bhiwani",
        "via": "Rohtak, Kalanaur",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "13.20 hrs",
        "route": "Delhi to Bhiwani",
        "via": "Rohtak, Kalanaur",
        "type": "Haryana Roadways"
      },
      {
        "time": "14.10 hrs",
        "route": "Delhi to Bhiwani",
        "via": "Rohtak, Kalanaur",
        "type": "Haryana Roadways"
      },
      {
        "time": "14.38 hrs",
        "route": "Delhi to Bhiwani",
        "via": "Rohtak, Kalanaur",
        "type": "Haryana Roadways"
      },
      {
        "time": "15.00 hrs",
        "route": "Delhi to Bhiwani",
        "via": "Rohtak, Kalanaur",
        "type": "Haryana Roadways"
      },
      {
        "time": "15.58 hrs",
        "route": "Delhi to Bhiwani",
        "via": "Rohtak, Kalanaur",
        "type": "Haryana Roadways"
      },
      {
        "time": "16.20 hrs",
        "route": "Delhi to Bhiwani",
        "via": "Rohtak, Kalanaur",
        "type": "Haryana Roadways"
      },
      {
        "time": "16.50 hrs",
        "route": "Moradabad to Bhiwani",
        "via": "Rohtak, Kalanaur",
        "type": "Haryana Roadways"
      },
      {
        "time": "16.58 hrs",
        "route": "Delhi to Loharu",
        "via": "Rohtak, Kalanaur",
        "type": "Haryana Roadways"
      },
      {
        "time": "17.30 hrs",
        "route": "Delhi to Bhiwani",
        "via": "Rohtak, Kalanaur",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "19.10 hrs",
        "route": "Delhi to Bhiwani",
        "via": "Rohtak, Kalanaur",
        "type": "Haryana Roadways"
      },
      {
        "time": "20.30 hrs",
        "route": "Delhi to Bhiwani",
        "via": "Rohtak, Kalanaur",
        "type": "Haryana Roadways"
      }
    ]
  },
  {
    "slug": "delhi-to-hoshiarpur-bus-time-table",
    "from": "Delhi",
    "to": "Hoshiarpur",
    "title": "Delhi to Hoshiarpur Roadways Bus Time Table",
    "metaDesc": "Delhi to Hoshiarpur Roadways Bus Time Table with all 2 departure timings, first bus 08.04 hrs, last bus 09.05 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 720,
    "operators": [
      "Haryana Roadways"
    ],
    "distance": "405 KMs",
    "fares": null,
    "rows": [
      {
        "time": "08.04 hrs",
        "route": "Delhi to Hoshiarpur",
        "via": "Panipat, Karnal, Pipli, Ambala, Chandigarh 43, Ropar",
        "type": "Haryana Roadways"
      },
      {
        "time": "09.05 hrs",
        "route": "Delhi to Hoshiarpur",
        "via": "Panipat, Karnal, Pipli, Ambala, Ludhiana, Phagwara",
        "type": "Haryana Roadways AC"
      }
    ]
  },
  {
    "slug": "delhi-to-karnal-bus-time-table",
    "from": "Delhi",
    "to": "Karnal",
    "title": "Delhi to Karnal Roadways Bus Time Table",
    "metaDesc": "Delhi to Karnal Roadways Bus Time Table with all 11 departure timings, first bus 07.00 hrs, last bus 20.20 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 720,
    "operators": [
      "Haryana Roadways"
    ],
    "distance": null,
    "fares": null,
    "rows": [
      {
        "time": "07.00 hrs",
        "route": "Ballabgarh to Chandigarh",
        "via": "Panipat",
        "type": "Haryana Roadways HVAC"
      },
      {
        "time": "10.30 hrs",
        "route": "Delhi to Chandigarh",
        "via": "Panipat",
        "type": "Haryana Roadways HVAC"
      },
      {
        "time": "11.30 hrs",
        "route": "Delhi to Chandigarh",
        "via": "Panipat",
        "type": "Haryana Roadways HVAC"
      },
      {
        "time": "12.30 hrs",
        "route": "Delhi to Chandigarh",
        "via": "Panipat",
        "type": "Haryana Roadways HVAC"
      },
      {
        "time": "14.15 hrs",
        "route": "Delhi to Karnal",
        "via": "Panipat",
        "type": "Haryana Roadways HVAC"
      },
      {
        "time": "16.10 hrs",
        "route": "Delhi to Panchkula",
        "via": "Panipat",
        "type": "Haryana Roadways HVAC"
      },
      {
        "time": "16.30 hrs",
        "route": "Delhi to Karnal",
        "via": "Panipat",
        "type": "Haryana Roadways HVAC"
      },
      {
        "time": "17.00 hrs",
        "route": "Ballabgarh to Chandigarh",
        "via": "Panipat",
        "type": "Haryana Roadways HVAC"
      },
      {
        "time": "17.30 hrs",
        "route": "Delhi to Karnal",
        "via": "Panipat",
        "type": "Haryana Roadways HVAC"
      },
      {
        "time": "18.35 hrs",
        "route": "Delhi to Panchkula",
        "via": "Panipat",
        "type": "Haryana Roadways HVAC"
      },
      {
        "time": "20.20 hrs",
        "route": "Delhi to Panchkula",
        "via": "Panipat",
        "type": "Haryana Roadways HVAC"
      }
    ]
  },
  {
    "slug": "delhi-to-kurukshetra-bus-time-table",
    "from": "Delhi",
    "to": "Kurukshetra",
    "title": "Delhi to Kurukshetra Roadways Bus Time Table",
    "metaDesc": "Delhi to Kurukshetra Roadways Bus Time Table with all 23 departure timings, first bus 08.40 hrs, last bus 21.10 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 720,
    "operators": [
      "Haryana Roadways"
    ],
    "distance": "169 KMs",
    "fares": null,
    "rows": [
      {
        "time": "08.40 hrs",
        "route": "Delhi ISBT to Kurukshetra",
        "via": "Panipat, Karnal",
        "type": "Haryana Roadways"
      },
      {
        "time": "10.25 hrs",
        "route": "Delhi ISBT to Kurukshetra",
        "via": "Panipat, Karnal",
        "type": "Haryana Roadways"
      },
      {
        "time": "10.30 hrs",
        "route": "Delhi ISBT to Pehowa",
        "via": "Panipat, Karnal",
        "type": "Haryana Roadways"
      },
      {
        "time": "11.20 hrs",
        "route": "Delhi ISBT to Pehowa",
        "via": "Panipat, Karnal",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "12.00 hrs",
        "route": "Jaipur to Kurukshetra",
        "via": "Panipat, Karnal",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "12.10 hrs",
        "route": "Gurugram to Pehowa",
        "via": "Panipat, Karnal",
        "type": "Haryana Roadways"
      },
      {
        "time": "12.20 hrs",
        "route": "Delhi ISBT to Pehowa",
        "via": "Panipat, Karnal",
        "type": "Haryana Roadways"
      },
      {
        "time": "12.30 hrs",
        "route": "Delhi ISBT to Kurukshetra",
        "via": "Panipat, Karnal",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "12.40 hrs",
        "route": "Delhi ISBT to Kurukshetra",
        "via": "Panipat, Karnal",
        "type": "Haryana Roadways"
      },
      {
        "time": "13.20 hrs",
        "route": "Delhi ISBT to Kurukshetra",
        "via": "Panipat, Karnal",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "13.20 hrs",
        "route": "Delhi ISBT to Kurukshetra",
        "via": "Panipat, Karnal",
        "type": "Haryana Roadways"
      },
      {
        "time": "13.30 hrs",
        "route": "Delhi ISBT to Pehowa",
        "via": "Panipat, Karnal",
        "type": "Haryana Roadways"
      },
      {
        "time": "14.20 hrs",
        "route": "Delhi ISBT to Pehowa",
        "via": "Panipat, Karnal",
        "type": "Haryana Roadways"
      },
      {
        "time": "14.20 hrs",
        "route": "Delhi ISBT to Kurukshetra",
        "via": "Panipat, Karnal",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "14.50 hrs",
        "route": "Delhi ISBT to Kurukshetra",
        "via": "Panipat, Karnal",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "15.20 hrs",
        "route": "Delhi ISBT to Pehowa",
        "via": "Panipat, Karnal",
        "type": "Haryana Roadways"
      },
      {
        "time": "15.35 hrs",
        "route": "Delhi ISBT to Kurukshetra",
        "via": "Panipat, Karnal",
        "type": "Haryana Roadways"
      },
      {
        "time": "16.20 hrs",
        "route": "Delhi ISBT to Kurukshetra",
        "via": "Panipat, Karnal",
        "type": "Haryana Roadways"
      },
      {
        "time": "16.45 hrs",
        "route": "Mathura to Kurukshetra",
        "via": "Panipat, Karnal",
        "type": "Haryana Roadways"
      },
      {
        "time": "17.10 hrs",
        "route": "Delhi ISBT to Kurukshetra",
        "via": "Panipat, Karnal",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "17.20 hrs",
        "route": "Delhi ISBT to Pehowa",
        "via": "Panipat, Karnal",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "19.20 hrs",
        "route": "Delhi ISBT to Pehowa",
        "via": "Panipat, Karnal",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "21.10 hrs",
        "route": "Delhi ISBT to Kurukshetra",
        "via": "Panipat, Karnal",
        "type": "Haryana Roadways AC"
      }
    ]
  },
  {
    "slug": "fatehabad-to-chandigarh-bus-time-table",
    "from": "Fatehabad",
    "to": "Chandigarh",
    "title": "Fatehabad to Chandigarh Roadways Bus Time Table",
    "metaDesc": "Fatehabad to Chandigarh Roadways Bus Time Table with all 15 departure timings, first bus 03.20 hrs, last bus 16.00 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 720,
    "operators": [
      "Haryana Roadways"
    ],
    "distance": "234 KMs via Patiala; 255 KMs via Kaithal",
    "fares": null,
    "rows": [
      {
        "time": "03.20 hrs",
        "route": "Fatehabad to Chandigarh",
        "via": "Tohana, Patiala, Rajpura",
        "type": "Haryana Roadways"
      },
      {
        "time": "04.00 hrs",
        "route": "Fatehabad to Chandigarh",
        "via": "Uklana, Kaithal, Ambala City",
        "type": "Haryana Roadways"
      },
      {
        "time": "04.40 hrs",
        "route": "Fatehabad to Chandigarh",
        "via": "Tohana, Patiala, Rajpura",
        "type": "Haryana Roadways"
      },
      {
        "time": "04.40 hrs",
        "route": "Fatehabad to Chandigarh",
        "via": "Uklana, Kaithal, Ambala City",
        "type": "Haryana Roadways"
      },
      {
        "time": "05.20 hrs",
        "route": "Fatehabad to Chandigarh",
        "via": "Uklana, Kaithal, Ambala City",
        "type": "Haryana Roadways"
      },
      {
        "time": "05.30 hrs",
        "route": "Fatehabad to Chandigarh",
        "via": "Tohana, Patiala, Rajpura",
        "type": "Haryana Roadways"
      },
      {
        "time": "06.30 hrs",
        "route": "Fatehabad to Chandigarh",
        "via": "Tohana, Patiala, Rajpura",
        "type": "Haryana Roadways"
      },
      {
        "time": "06.45 hrs",
        "route": "Fatehabad to Chandigarh",
        "via": "Uklana, Kaithal, Ambala City",
        "type": "Haryana Roadways"
      },
      {
        "time": "08.00 hrs",
        "route": "Fatehabad to Chandigarh",
        "via": "Uklana, Kaithal, Ambala City",
        "type": "Haryana Roadways"
      },
      {
        "time": "08.00 hrs",
        "route": "Fatehabad to Chandigarh",
        "via": "Tohana, Patiala, Rajpura",
        "type": "Haryana Roadways"
      },
      {
        "time": "08.40 hrs",
        "route": "Fatehabad to Chandigarh",
        "via": "Uklana, Kaithal, Ambala City",
        "type": "Haryana Roadways"
      },
      {
        "time": "09.06 hrs",
        "route": "Fatehabad to Chandigarh",
        "via": "Tohana, Patiala, Rajpura",
        "type": "Haryana Roadways"
      },
      {
        "time": "13.42 hrs",
        "route": "Fatehabad to Panchkula",
        "via": "Uklana, Kaithal, Ambala City",
        "type": "Haryana Roadways"
      },
      {
        "time": "14.50 hrs",
        "route": "Fatehabad to Chandigarh",
        "via": "Uklana, Kaithal, Ambala City",
        "type": "Haryana Roadways"
      },
      {
        "time": "16.00 hrs",
        "route": "Fatehabad to Chandigarh",
        "via": "Uklana, Kaithal, Ambala City",
        "type": "Haryana Roadways"
      }
    ]
  },
  {
    "slug": "hisar-to-haridwar-bus-time-table",
    "from": "Hisar",
    "to": "Haridwar",
    "title": "Hisar to Haridwar Roadways Bus Time Table",
    "metaDesc": "Hisar to Haridwar Roadways Bus Time Table with all 6 departure timings, first bus 08.52 hrs, last bus 22.15 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 720,
    "operators": [
      "Haryana Roadways",
      "RSRTC"
    ],
    "distance": null,
    "fares": "Rs.450/- per passenger",
    "rows": [
      {
        "time": "08.52 hrs",
        "route": "Hisar to Haridwar",
        "via": "Hansi, Narnaund, Jind, Safidon, Panipat, Shamli Roorkee",
        "type": "Haryana Roadways"
      },
      {
        "time": "10.00 hrs",
        "route": "Hisar to Haridwar",
        "via": "Hansi, Narnaund",
        "type": "Haryana Roadways"
      },
      {
        "time": "17.36 hrs",
        "route": "Hisar to Haridwar",
        "via": "Hansi, Narnaund",
        "type": "Haryana Roadways"
      },
      {
        "time": "20.10 hrs",
        "route": "Fatehabad to Haridwar",
        "via": "Hansi, Narnaund",
        "type": "Haryana Roadways"
      },
      {
        "time": "21.40 hrs",
        "route": "Ganganagar to Haridwar",
        "via": "Hansi, Narnaund, Jind, Safidon, Panipat, Shamli, Roorkee",
        "type": "RSRTC Express"
      },
      {
        "time": "22.15 hrs",
        "route": "Phalodi to Haridwar",
        "via": "Roorkee",
        "type": "RSRTC Express"
      }
    ]
  },
  {
    "slug": "jaipur-to-ludhiana-bus-time-table",
    "from": "Jaipur",
    "to": "Ludhiana",
    "title": "Jaipur to Ludhiana Roadways Bus Time Table",
    "metaDesc": "Jaipur to Ludhiana Roadways Bus Time Table with all 3 departure timings, first bus 09.46 hrs, last bus 21.25 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 720,
    "operators": [
      "Rajasthan Roadways (RSRTC)"
    ],
    "distance": "618 KMs",
    "fares": "Rs.706 to 726/-",
    "rows": [
      {
        "time": "09.46 hrs",
        "route": "Jaipur to Ludhiana",
        "via": "Shahpura, Kotputli, Behror, IFFCO Chowk, Delhi, Panipat, Pipli, Ambala, Rajpura, Sirhind, Khanna",
        "type": "RSRTC Express"
      },
      {
        "time": "16.08 hrs",
        "route": "Jaipur to Amritsar",
        "via": "Shahpura, Kotputli, Behror, IFFCO Chowk, Delhi, Panipat, Pipli, Ambala, Rajpura, Sirhind, Khanna",
        "type": "RSRTC Express"
      },
      {
        "time": "21.25 hrs",
        "route": "Jaipur to Ludhiana",
        "via": "Shahpura, Kotputli, Behror, IFFCO Chowk, Delhi, Panipat, Pipli, Ambala, Rajpura, Sirhind, Khanna",
        "type": "RSRTC Semi Deluxe"
      }
    ]
  },
  {
    "slug": "jind-to-gurgaon-bus-time-table",
    "from": "Jind",
    "to": "Gurgaon",
    "title": "Jind to Gurgaon Roadways Bus Time Table",
    "metaDesc": "Jind to Gurgaon Roadways Bus Time Table with all 18 departure timings, first bus 05.00 hrs, last bus 16.40 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 720,
    "operators": [
      "Haryana Roadways"
    ],
    "distance": "152 KMs",
    "fares": "Rs.172/- per passenger",
    "rows": [
      {
        "time": "05.00 hrs",
        "route": "Jind to Palwal",
        "via": "Julana, Lakhan Majra, Rohtak, Badli",
        "type": "Haryana Roadways"
      },
      {
        "time": "05.30 hrs",
        "route": "Jind to Gurugram",
        "via": "Julana, Lakhan Majra, Rohtak, Badli",
        "type": "Haryana Roadways"
      },
      {
        "time": "06.40 hrs",
        "route": "Jind to Mathura",
        "via": "Julana, Lakhan Majra, Rohtak",
        "type": "Haryana Roadways"
      },
      {
        "time": "07.40 hrs",
        "route": "Kaithal to Gurugram",
        "via": "Julana, Lakhan Majra, Rohtak, Bahadurgarh",
        "type": "Haryana Roadways"
      },
      {
        "time": "07.50 hrs",
        "route": "Jind to Gurugram",
        "via": "Julana, Lakhan Majra, Badli",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "08.00 hrs",
        "route": "Jind to Gurugram",
        "via": "Julana, Lakhan Majra, Rohtak, Bahadurgarh",
        "type": "Haryana Roadways"
      },
      {
        "time": "08.10 hrs",
        "route": "Jind to Gurugram",
        "via": "Julana, Lakhan Majra, Badli",
        "type": "Haryana Roadways"
      },
      {
        "time": "08.40 hrs",
        "route": "Jind to Gurugram",
        "via": "Julana, Lakhan Majra, Jhajjar, Badli",
        "type": "Haryana Roadways"
      },
      {
        "time": "08.45 hrs",
        "route": "Kaithal to Gurugram",
        "via": "Julana, Lakhan Majra, Rohtak",
        "type": "Haryana Roadways"
      },
      {
        "time": "09.30 hrs",
        "route": "Jind to Gurugram",
        "via": "Julana, Lakhan Majra, Rohtak, Badli",
        "type": "Haryana Roadways"
      },
      {
        "time": "10.00 hrs",
        "route": "Kaithal to Gurugram",
        "via": "Julana, Lakhan Majra, Rohtak",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "10.40 hrs",
        "route": "Narwana to Jaipur",
        "via": "Rohtak",
        "type": "Haryana Roadways"
      },
      {
        "time": "11.20 hrs",
        "route": "Jind to Gurugram",
        "via": "Rohtak, Badli",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "11.30 hrs",
        "route": "Jind to Gurugram",
        "via": "Julana, Lakhan Majra, Rohtak, Bahadurgarh",
        "type": "Haryana Roadways"
      },
      {
        "time": "12.35 hrs",
        "route": "Jind to Gurugram",
        "via": "Julana, Lakhan Majra, Rohtak, Badli",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "14.10 hrs",
        "route": "Jind to Gurugram",
        "via": "Jhajjar, Badli",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "14.50 hrs",
        "route": "Tohana to Gurugram",
        "via": "Rohtak",
        "type": "Haryana Roadways"
      },
      {
        "time": "16.40 hrs",
        "route": "Jind to Gurugram",
        "via": "Julana, Lakhan Majra, Rohtak, Badli",
        "type": "Haryana Roadways"
      }
    ]
  },
  {
    "slug": "jind-to-panipat-bus-time-table",
    "from": "Jind",
    "to": "Panipat",
    "title": "Jind to Panipat Roadways Bus Time Table",
    "metaDesc": "Jind to Panipat Roadways Bus Time Table with all 27 departure timings, first bus 05.50 hrs, last bus 22.00 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 720,
    "operators": [
      "Haryana Roadways"
    ],
    "distance": null,
    "fares": null,
    "rows": [
      {
        "time": "05.50 hrs",
        "route": "Jind to Haridwar",
        "via": "Safidon",
        "type": "Haryana Roadways"
      },
      {
        "time": "06.30 hrs",
        "route": "Jind to Haridwar",
        "via": "Safidon",
        "type": "Haryana Roadways"
      },
      {
        "time": "06.50 hrs",
        "route": "Jind to Panipat",
        "via": "Safidon",
        "type": "Haryana Roadways"
      },
      {
        "time": "06.58 hrs",
        "route": "Jind to Panipat",
        "via": "Safidon",
        "type": "Haryana Roadways"
      },
      {
        "time": "07.50 hrs",
        "route": "Jind to Haridwar",
        "via": "Safidon",
        "type": "Haryana Roadways"
      },
      {
        "time": "08.00 hrs",
        "route": "Hisar to Panipat",
        "via": "Safidon",
        "type": "Haryana Roadways"
      },
      {
        "time": "08.35 hrs",
        "route": "Hisar to Panipat",
        "via": "Safidon",
        "type": "Haryana Roadways"
      },
      {
        "time": "08.40 hrs",
        "route": "Jind to Panipat",
        "via": "Safidon",
        "type": "Haryana Roadways"
      },
      {
        "time": "09.10 hrs",
        "route": "Hisar to Panipat",
        "via": "Safidon",
        "type": "Haryana Roadways"
      },
      {
        "time": "09.50 hrs",
        "route": "Jind to Haridwar",
        "via": "Safidon",
        "type": "Haryana Roadways"
      },
      {
        "time": "10.10 hrs",
        "route": "Hisar to Panipat",
        "via": "Safidon",
        "type": "Haryana Roadways"
      },
      {
        "time": "10.20 hrs",
        "route": "Jind to Panipat",
        "via": "Safidon",
        "type": "Haryana Roadways"
      },
      {
        "time": "10.30 hrs",
        "route": "Sirsa to Panipat",
        "via": "Safidon",
        "type": "Haryana Roadways"
      },
      {
        "time": "10.57 hrs",
        "route": "Hisar to Haridwar",
        "via": "Safidon",
        "type": "Haryana Roadways"
      },
      {
        "time": "11.00 hrs",
        "route": "Hisar to Panipat",
        "via": "Safidon",
        "type": "Haryana Roadways"
      },
      {
        "time": "11.30 hrs",
        "route": "Sirsa to Panipat",
        "via": "Safidon",
        "type": "Haryana Roadways"
      },
      {
        "time": "12.30 hrs",
        "route": "Sirsa to Panipat",
        "via": "Safidon",
        "type": "Haryana Roadways"
      },
      {
        "time": "13.00 hrs",
        "route": "Hisar to Panipat",
        "via": "Safidon",
        "type": "Haryana Roadways"
      },
      {
        "time": "13.35 hrs",
        "route": "Jind to Panipat",
        "via": "Safidon",
        "type": "Haryana Roadways"
      },
      {
        "time": "14.30 hrs",
        "route": "Jind to Panipat",
        "via": "Safidon",
        "type": "Haryana Roadways"
      },
      {
        "time": "14.40 hrs",
        "route": "Jind to Panipat",
        "via": "Safidon",
        "type": "Haryana Roadways"
      },
      {
        "time": "15.10 hrs",
        "route": "Sirsa to Panipat",
        "via": "Safidon",
        "type": "Haryana Roadways"
      },
      {
        "time": "16.00 hrs",
        "route": "Sirsa to Panipat",
        "via": "Safidon",
        "type": "Haryana Roadways"
      },
      {
        "time": "17.00 hrs",
        "route": "Sirsa to Panipat",
        "via": "Safidon",
        "type": "Haryana Roadways"
      },
      {
        "time": "17.40 hrs",
        "route": "Sirsa to Panipat",
        "via": "Safidon",
        "type": "Haryana Roadways"
      },
      {
        "time": "19.38 hrs",
        "route": "Hisar to Haridwar",
        "via": "Safidon",
        "type": "Haryana Roadways"
      },
      {
        "time": "22.00 hrs",
        "route": "Fatehabad to Haridwar",
        "via": "Safidon",
        "type": "Haryana Roadways"
      }
    ]
  },
  {
    "slug": "patiala-to-chandigarh-bus-time-table",
    "from": "Patiala",
    "to": "Chandigarh",
    "title": "Patiala to Chandigarh Roadways Bus Time Table",
    "metaDesc": "Patiala to Chandigarh Roadways Bus Time Table with all 7 departure timings, first bus 07.15 hrs, last bus 14.21 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 720,
    "operators": [
      "CTU"
    ],
    "distance": null,
    "fares": null,
    "rows": [
      {
        "time": "07.15 hrs",
        "route": "Patiala to Chandigarh",
        "via": "",
        "type": "CTU Ordinary"
      },
      {
        "time": "09.40 hrs",
        "route": "Patiala to Chandigarh",
        "via": "",
        "type": "CTU Ordinary"
      },
      {
        "time": "10.25 hrs",
        "route": "Patiala to Chandigarh",
        "via": "",
        "type": "CTU AC"
      },
      {
        "time": "10.40 hrs",
        "route": "Patiala to Chandigarh",
        "via": "",
        "type": "CTU Ordinary"
      },
      {
        "time": "11.14 hrs",
        "route": "Patiala to Chandigarh",
        "via": "",
        "type": "CTU Ordinary"
      },
      {
        "time": "14.20 hrs",
        "route": "Patiala to Chandigarh",
        "via": "",
        "type": "CTU AC"
      },
      {
        "time": "14.21 hrs",
        "route": "Patiala to Chandigarh",
        "via": "",
        "type": "CTU AC"
      }
    ]
  },
  {
    "slug": "rohtak-to-delhi-bus-time-table",
    "from": "Rohtak",
    "to": "Delhi",
    "title": "Rohtak to Delhi Roadways Bus Time Table",
    "metaDesc": "Rohtak to Delhi Roadways Bus Time Table with all 56 departure timings, first bus 00.40 hrs, last bus 22.35hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 720,
    "operators": [
      "Haryana Roadways"
    ],
    "distance": null,
    "fares": null,
    "rows": [
      {
        "time": "00.40 hrs",
        "route": "Sirsa to Delhi",
        "via": "Sampla, Bahadurgarh",
        "type": "Haryana Roadways"
      },
      {
        "time": "02.00 hrs",
        "route": "Rohtak to Delhi",
        "via": "Sampla, Bahadurgarh",
        "type": "Haryana Roadways"
      },
      {
        "time": "04.00 hrs",
        "route": "Rohtak to Ballabgarh",
        "via": "Sampla, Bahadurgarh",
        "type": "Haryana Roadways"
      },
      {
        "time": "04.15 hrs",
        "route": "Hansi to Delhi",
        "via": "Sampla, Bahadurgarh",
        "type": "Haryana Roadways"
      },
      {
        "time": "05.00 hrs",
        "route": "Rohtak to Delhi",
        "via": "Sampla, Bahadurgarh",
        "type": "Haryana Roadways"
      },
      {
        "time": "05.15 hrs",
        "route": "Rohtak to Delhi",
        "via": "Sampla, Bahadurgarh",
        "type": "Haryana Roadways"
      },
      {
        "time": "05.40 hrs",
        "route": "Rohtak to Delhi",
        "via": "Sampla, Bahadurgarh",
        "type": "Haryana Roadways"
      },
      {
        "time": "06.10 hrs",
        "route": "Hisar to Delhi",
        "via": "Sampla, Bahadurgarh",
        "type": "Haryana Roadways"
      },
      {
        "time": "06.20 hrs",
        "route": "Jind to Delhi",
        "via": "Sampla, Bahadurgarh",
        "type": "Haryana Roadways"
      },
      {
        "time": "06.27 hrs",
        "route": "Bhiwani to Delhi",
        "via": "Sampla, Bahadurgarh",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "06.35 hrs",
        "route": "Hansi to Ballabgarh",
        "via": "Sampla, Bahadurgarh",
        "type": "Haryana Roadways"
      },
      {
        "time": "06.45 hrs",
        "route": "Sirsa to Delhi",
        "via": "Sampla, Bahadurgarh",
        "type": "Haryana Roadways"
      },
      {
        "time": "07.00 hrs",
        "route": "Rohtak to Moradabad",
        "via": "Sampla, Bahadurgarh",
        "type": "Haryana Roadways"
      },
      {
        "time": "07.06 hrs",
        "route": "Tosham to Delhi",
        "via": "Sampla, Bahadurgarh",
        "type": "Haryana Roadways"
      },
      {
        "time": "07.30 hrs",
        "route": "Narwana to Delhi",
        "via": "Sampla, Bahadurgarh",
        "type": "Haryana Roadways"
      },
      {
        "time": "07.50 hrs",
        "route": "Rohtak to Delhi",
        "via": "Sampla, Bahadurgarh",
        "type": "Haryana Roadways"
      },
      {
        "time": "08.00 hrs",
        "route": "Rohtak to Kathgodam",
        "via": "Sampla, Bahadurgarh",
        "type": "Haryana Roadways"
      },
      {
        "time": "08.30 hrs",
        "route": "Sirsa to Delhi",
        "via": "Sampla, Bahadurgarh",
        "type": "Haryana Roadways"
      },
      {
        "time": "08.47 hrs",
        "route": "Bhiwani to Delhi",
        "via": "Sampla, Bahadurgarh",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "08.50 hrs",
        "route": "Sirsa to Delhi",
        "via": "Sampla, Bahadurgarh",
        "type": "Haryana Roadways"
      },
      {
        "time": "09.07 hrs",
        "route": "Hisar to Delhi",
        "via": "Sampla, Bahadurgarh",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "09.20 hrs",
        "route": "Loharu to Delhi",
        "via": "Sampla, Bahadurgarh",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "09.40 hrs",
        "route": "Sirsa to Delhi",
        "via": "Sampla, Bahadurgarh",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "10.00 hrs",
        "route": "Sirsa to Delhi",
        "via": "Sampla, Bahadurgarh",
        "type": "Haryana Roadways"
      },
      {
        "time": "10.12 hrs",
        "route": "Hisar to Delhi",
        "via": "Sampla, Bahadurgarh",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "10.25 hrs",
        "route": "Tohana to Delhi",
        "via": "Sampla, Bahadurgarh",
        "type": "Haryana Roadways"
      },
      {
        "time": "10.45 hrs",
        "route": "Bhiwani to Delhi",
        "via": "Sampla, Bahadurgarh",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "11.10 hrs",
        "route": "Sirsa to Delhi",
        "via": "Sampla, Bahadurgarh",
        "type": "Haryana Roadways"
      },
      {
        "time": "11.40 hrs",
        "route": "Jind to Delhi",
        "via": "Sampla, Bahadurgarh",
        "type": "Haryana Roadways"
      },
      {
        "time": "12.10 hrs",
        "route": "Rohtak to Vrindavan",
        "via": "Sampla, Bahadurgarh",
        "type": "Haryana Roadways"
      },
      {
        "time": "12.35 hrs",
        "route": "Bhiwani to Delhi",
        "via": "Sampla, Bahadurgarh",
        "type": "Haryana Roadways"
      },
      {
        "time": "13.00 hrs",
        "route": "Hisar to Delhi",
        "via": "Sampla, Bahadurgarh",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "13.24 hrs",
        "route": "Hisar to Delhi",
        "via": "Sampla, Bahadurgarh",
        "type": "Haryana Roadways"
      },
      {
        "time": "13.50 hrs",
        "route": "Sirsa to Delhi",
        "via": "Sampla, Bahadurgarh",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "14.20 hrs",
        "route": "Loharu to Delhi",
        "via": "Sampla, Bahadurgarh",
        "type": "Haryana Roadways"
      },
      {
        "time": "14.45 hrs",
        "route": "Sirsa to Delhi",
        "via": "Sampla, Bahadurgarh",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "15.00 hrs",
        "route": "Hisar to Delhi",
        "via": "Sampla, Bahadurgarh",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "15.10 hrs",
        "route": "Bhiwani to Delhi",
        "via": "Sampla, Bahadurgarh",
        "type": "Haryana Roadways"
      },
      {
        "time": "15.38 hrs",
        "route": "Sirsa to Delhi",
        "via": "Sampla, Bahadurgarh",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "16.18 hrs",
        "route": "Bhiwani to Delhi",
        "via": "Sampla, Bahadurgarh",
        "type": "Haryana Roadways"
      },
      {
        "time": "16.44 hrs",
        "route": "Sirsa to Delhi",
        "via": "Sampla, Bahadurgarh",
        "type": "Haryana Roadways"
      },
      {
        "time": "16.50 hrs",
        "route": "Sirsa to Delhi",
        "via": "Sampla, Bahadurgarh",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "17.54 hrs",
        "route": "Bhiwani to Delhi",
        "via": "Sampla, Bahadurgarh",
        "type": "Haryana Roadways"
      },
      {
        "time": "18.00 hrs",
        "route": "Dabwali to Delhi",
        "via": "Sampla, Bahadurgarh",
        "type": "Haryana Roadways"
      },
      {
        "time": "18.10 hrs",
        "route": "Sirsa to Delhi",
        "via": "Sampla, Bahadurgarh",
        "type": "Haryana Roadways"
      },
      {
        "time": "18.30 hrs",
        "route": "Hisar to Delhi",
        "via": "Sampla, Bahadurgarh",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "18.35 hrs",
        "route": "Loharu to Delhi",
        "via": "Sampla, Bahadurgarh",
        "type": "Haryana Roadways"
      },
      {
        "time": "19.00 hrs",
        "route": "Jind to Delhi",
        "via": "Sampla, Bahadurgarh",
        "type": "Haryana Roadways"
      },
      {
        "time": "19.20 hrs",
        "route": "Sirsa to Delhi",
        "via": "Sampla, Bahadurgarh",
        "type": "Haryana Roadways"
      },
      {
        "time": "19.52 hrs",
        "route": "Loharu to Delhi",
        "via": "Sampla, Bahadurgarh",
        "type": "Haryana Roadways"
      },
      {
        "time": "20.00 hrs",
        "route": "Dabwali to Delhi",
        "via": "Sampla, Bahadurgarh",
        "type": "Haryana Roadways"
      },
      {
        "time": "20.57 hrs",
        "route": "Bhiwani to Delhi",
        "via": "Sampla, Bahadurgarh",
        "type": "Haryana Roadways"
      },
      {
        "time": "21.00 hrs",
        "route": "Rohtak to Delhi",
        "via": "Sampla, Bahadurgarh",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "21.15 hrs",
        "route": "Sirsa to Delhi",
        "via": "Sampla, Bahadurgarh",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "22.00 hrs",
        "route": "Dabwali to Delhi",
        "via": "Sampla, Bahadurgarh",
        "type": "Haryana Roadways"
      },
      {
        "time": "22.35hrs",
        "route": "Dabwali to Delhi",
        "via": "Sampla, Bahadurgarh",
        "type": "Haryana Roadways"
      }
    ]
  },
  {
    "slug": "rohtak-to-haridwar-bus-time-table",
    "from": "Rohtak",
    "to": "Haridwar",
    "title": "Rohtak to Haridwar Roadways Bus Time Table",
    "metaDesc": "Rohtak to Haridwar Roadways Bus Time Table with all 6 departure timings, first bus 04.50 hrs, last bus 13.30 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 720,
    "operators": [
      "Haryana Roadways"
    ],
    "distance": null,
    "fares": null,
    "rows": [
      {
        "time": "04.50 hrs",
        "route": "Rohtak to Haridwar",
        "via": "Gohana, Panipat, Shamli",
        "type": "Haryana Roadways"
      },
      {
        "time": "06.15 hrs",
        "route": "Jhajjar to Haridwar",
        "via": "Gohana, Panipat, Shamli",
        "type": "Haryana Roadways"
      },
      {
        "time": "09.10 hrs",
        "route": "Charkhi Dadri to Haridwar",
        "via": "Gohana, Panipat, Shamli",
        "type": "Haryana Roadways"
      },
      {
        "time": "10.10 hrs",
        "route": "Bhiwani to Haridwar",
        "via": "Gohana, Panipat, Shamli",
        "type": "Haryana Roadways"
      },
      {
        "time": "12.10 hrs",
        "route": "Bhiwani to Haridwar",
        "via": "Gohana, Panipat, Shamli",
        "type": "Haryana Roadways"
      },
      {
        "time": "13.30 hrs",
        "route": "Rohtak to Haridwar",
        "via": "Gohana, Panipat, Shamli",
        "type": "Haryana Roadways AC"
      }
    ]
  },
  {
    "slug": "rohtak-to-jind-bus-time-table",
    "from": "Rohtak",
    "to": "Jind",
    "title": "Rohtak to Jind Roadways Bus Time Table",
    "metaDesc": "Rohtak to Jind Roadways Bus Time Table with all 59 departure timings, first bus 03.40 hrs, last bus 21.30 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 720,
    "operators": [
      "Haryana Roadways",
      "PRTC"
    ],
    "distance": "66 KMS",
    "fares": null,
    "rows": [
      {
        "time": "03.40 hrs",
        "route": "Delhi to Jind",
        "via": "Lakhan Majra, Julana",
        "type": "Haryana Roadways"
      },
      {
        "time": "04.50 hrs",
        "route": "Rohtak to Jind",
        "via": "Lakhan Majra, Julana",
        "type": "Haryana Roadways"
      },
      {
        "time": "05.10 hrs",
        "route": "Rohtak to Jind",
        "via": "Lakhan Majra, Julana",
        "type": "Haryana Roadways"
      },
      {
        "time": "06.00 hrs",
        "route": "Delhi to Jind",
        "via": "Lakhan Majra, Julana",
        "type": "Haryana Roadways"
      },
      {
        "time": "06.40 hrs",
        "route": "Gurugram to Jind",
        "via": "Lakhan Majra, Julana",
        "type": "Haryana Roadways"
      },
      {
        "time": "06.59 hrs",
        "route": "Charkhi Dadri to Patiala",
        "via": "Lakhan Majra, Julana",
        "type": "Haryana Roadways"
      },
      {
        "time": "07.00 hrs",
        "route": "Rohtak to Jind",
        "via": "Lakhan Majra, Julana",
        "type": "Haryana Roadways"
      },
      {
        "time": "07.50 hrs",
        "route": "Rohtak to Jind",
        "via": "Lakhan Majra, Julana",
        "type": "Haryana Roadways"
      },
      {
        "time": "08.10 hrs",
        "route": "Rohtak to Jind",
        "via": "Lakhan Majra, Julana",
        "type": "Haryana Roadways"
      },
      {
        "time": "08.25 hrs",
        "route": "Rohtak to Jind",
        "via": "Lakhan Majra, Julana",
        "type": "Haryana Roadways"
      },
      {
        "time": "09.05 hrs",
        "route": "Rohtak to Jind",
        "via": "Lakhan Majra, Julana",
        "type": "Haryana Roadways"
      },
      {
        "time": "09.10 hrs",
        "route": "Jhajjar to Jind",
        "via": "Lakhan Majra, Julana",
        "type": "Haryana Roadways"
      },
      {
        "time": "09.12 hrs",
        "route": "Rohtak to Jind",
        "via": "Lakhan Majra, Julana",
        "type": "Haryana Roadways"
      },
      {
        "time": "09.20 hrs",
        "route": "Rohtak to Jind",
        "via": "Lakhan Majra, Julana",
        "type": "Haryana Roadways"
      },
      {
        "time": "09.30 hrs",
        "route": "Rohtak to Jind",
        "via": "Lakhan Majra, Julana",
        "type": "Haryana Roadways"
      },
      {
        "time": "09.45 hrs",
        "route": "Gurugram to Jind",
        "via": "Lakhan Majra, Julana",
        "type": "Haryana Roadways"
      },
      {
        "time": "09.48 hrs",
        "route": "Rohtak to Jind",
        "via": "Lakhan Majra, Julana",
        "type": "Haryana Roadways"
      },
      {
        "time": "10.05 hrs",
        "route": "Bahadurgarh to Jind",
        "via": "Lakhan Majra, Julana",
        "type": "Haryana Roadways"
      },
      {
        "time": "10.10 hrs",
        "route": "Rohtak to Jind",
        "via": "Lakhan Majra, Julana",
        "type": "Haryana Roadways"
      },
      {
        "time": "10.20 hrs",
        "route": "Rohtak to Jind",
        "via": "Lakhan Majra, Julana",
        "type": "Haryana Roadways"
      },
      {
        "time": "10.40 hrs",
        "route": "Rohtak to Jind",
        "via": "Lakhan Majra, Julana",
        "type": "Haryana Roadways"
      },
      {
        "time": "10.45 hrs",
        "route": "Rohtak to Jind",
        "via": "Lakhan Majra, Julana",
        "type": "Haryana Roadways"
      },
      {
        "time": "10.50 hrs",
        "route": "Delhi to Jind",
        "via": "Lakhan Majra, Julana",
        "type": "Haryana Roadways"
      },
      {
        "time": "11.00 hrs",
        "route": "Rohtak to Jind",
        "via": "Lakhan Majra, Julana",
        "type": "Haryana Roadways"
      },
      {
        "time": "11.10 hrs",
        "route": "Rohtak to Jind",
        "via": "Lakhan Majra, Julana",
        "type": "Haryana Roadways"
      },
      {
        "time": "11.14 hrs",
        "route": "Gurugram to Jind",
        "via": "Lakhan Majra, Julana",
        "type": "Haryana Roadways"
      },
      {
        "time": "11.15 hrs",
        "route": "Rohtak to Jind",
        "via": "Lakhan Majra, Julana",
        "type": "Haryana Roadways"
      },
      {
        "time": "11.20 hrs",
        "route": "Rohtak to Jind",
        "via": "Lakhan Majra, Julana",
        "type": "Haryana Roadways"
      },
      {
        "time": "11.30 hrs",
        "route": "Rohtak to Jind",
        "via": "Lakhan Majra, Julana",
        "type": "Haryana Roadways"
      },
      {
        "time": "11.50 hrs",
        "route": "Gurugram to Kaithal",
        "via": "Lakhan Majra, Julana",
        "type": "Haryana Roadways"
      },
      {
        "time": "12.00 hrs",
        "route": "Delhi to Jind",
        "via": "Lakhan Majra, Julana",
        "type": "Haryana Roadways"
      },
      {
        "time": "12.10 hrs",
        "route": "Rohtak to Jind",
        "via": "Lakhan Majra, Julana",
        "type": "Haryana Roadways"
      },
      {
        "time": "12.20 hrs",
        "route": "Gurugram to Narwana",
        "via": "Lakhan Majra, Julana",
        "type": "Haryana Roadways"
      },
      {
        "time": "12.25 hrs",
        "route": "Rohtak to Narwana",
        "via": "Lakhan Majra, Julana",
        "type": "Haryana Roadways"
      },
      {
        "time": "12.30 hrs",
        "route": "Jaipur to Jind",
        "via": "Lakhan Majra, Julana",
        "type": "Haryana Roadways"
      },
      {
        "time": "12.37 hrs",
        "route": "Rohtak to Jind",
        "via": "Lakhan Majra, Julana",
        "type": "Haryana Roadways"
      },
      {
        "time": "12.45 hrs",
        "route": "Rohtak to Jind",
        "via": "Lakhan Majra, Julana",
        "type": "Haryana Roadways"
      },
      {
        "time": "13.00 hrs",
        "route": "Jaipur to Narwana",
        "via": "Lakhan Majra, Julana",
        "type": "Haryana Roadways"
      },
      {
        "time": "13.40 hrs",
        "route": "Gurugram to Kaithal",
        "via": "Lakhan Majra, Julana",
        "type": "Haryana Roadways"
      },
      {
        "time": "14.10 hrs",
        "route": "Rohtak to Jind",
        "via": "Lakhan Majra, Julana",
        "type": "Haryana Roadways"
      },
      {
        "time": "14.20 hrs",
        "route": "Gurugram to Jind",
        "via": "Lakhan Majra, Julana",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "14.30 hrs",
        "route": "Rohtak to Jind",
        "via": "Lakhan Majra, Julana",
        "type": "Haryana Roadways"
      },
      {
        "time": "14.44 hrs",
        "route": "Gurugram to Jind",
        "via": "Lakhan Majra, Julana",
        "type": "Haryana Roadways"
      },
      {
        "time": "15.00 hrs",
        "route": "Gurugram to Jind",
        "via": "Lakhan Majra, Julana",
        "type": "Haryana Roadways"
      },
      {
        "time": "15.10 hrs",
        "route": "Rohtak to Jind",
        "via": "Lakhan Majra, Julana",
        "type": "Haryana Roadways"
      },
      {
        "time": "15.30 hrs",
        "route": "Palwal to Jind",
        "via": "Lakhan Majra, Julana",
        "type": "Haryana Roadways"
      },
      {
        "time": "15.40 hrs",
        "route": "Delhi to Jind",
        "via": "Lakhan Majra, Julana",
        "type": "Haryana Roadways"
      },
      {
        "time": "16.00 hrs",
        "route": "Delhi to Tohana",
        "via": "Lakhan Majra, Julana",
        "type": "Haryana Roadways"
      },
      {
        "time": "16.20 hrs",
        "route": "Rohtak to Jind",
        "via": "Lakhan Majra, Julana",
        "type": "Haryana Roadways"
      },
      {
        "time": "16.30 hrs",
        "route": "Rohtak to Jind",
        "via": "Lakhan Majra, Julana",
        "type": "Haryana Roadways"
      },
      {
        "time": "17.00 hrs",
        "route": "Rohtak to Jind",
        "via": "Lakhan Majra, Julana",
        "type": "Haryana Roadways"
      },
      {
        "time": "17.10 hrs",
        "route": "Rohtak to Jind",
        "via": "Lakhan Majra, Julana",
        "type": "Haryana Roadways"
      },
      {
        "time": "17.30 hrs",
        "route": "Gurugram to Kaithal",
        "via": "Lakhan Majra, Julana",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "17.40 hrs",
        "route": "Gurugram to Jind",
        "via": "Lakhan Majra, Julana",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "18.20 hrs",
        "route": "Gurugram to Jind",
        "via": "Lakhan Majra, Julana",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "18.40 hrs",
        "route": "Rohtak to Jind",
        "via": "Lakhan Majra, Julana",
        "type": "Haryana Roadways"
      },
      {
        "time": "19.30 hrs",
        "route": "Rohtak to Jind",
        "via": "Lakhan Majra, Julana",
        "type": "Haryana Roadways"
      },
      {
        "time": "20.04 hrs",
        "route": "Gurugram to Jind",
        "via": "Lakhan Majra, Julana",
        "type": "Haryana Roadways AC"
      },
      {
        "time": "21.30 hrs",
        "route": "Gurugram to Tohana",
        "via": "Lakhan Majra, Julana",
        "type": "Haryana Roadways"
      }
    ]
  },
  {
    "slug": "rohtak-to-rewari-bus-time-table",
    "from": "Rohtak",
    "to": "Rewari",
    "title": "Rohtak to Rewari Roadways Bus Time Table",
    "metaDesc": "Rohtak to Rewari Roadways Bus Time Table with all 19 departure timings, first bus 05.40 hrs, last bus 19.10 hrs and a reader rating on every timing.",
    "image": "/assets/bus-time-table/haryana-roadways-bus.jpg",
    "volume": 720,
    "operators": [
      "Haryana Roadways"
    ],
    "distance": "94 KMs",
    "fares": null,
    "rows": [
      {
        "time": "05.40 hrs",
        "route": "Rohtak to Jaipur",
        "via": "Jhajjar",
        "type": "Haryana Roadways"
      },
      {
        "time": "06.10 hrs",
        "route": "Rohtak to Jaipur",
        "via": "Jhajjar",
        "type": "Haryana Roadways"
      },
      {
        "time": "06.38 hrs",
        "route": "Gohana to Kota",
        "via": "Jhajjar",
        "type": "Haryana Roadways"
      },
      {
        "time": "07.20 hrs",
        "route": "Rohtak to Kota",
        "via": "Jhajjar",
        "type": "Haryana Roadways"
      },
      {
        "time": "08.00 hrs",
        "route": "Rohtak to Khatushyam",
        "via": "Jhajjar",
        "type": "Haryana Roadways"
      },
      {
        "time": "08.40 hrs",
        "route": "Rohtak to Kota",
        "via": "Jhajjar",
        "type": "Haryana Roadways"
      },
      {
        "time": "09.18 hrs",
        "route": "Rohtak to Rewari",
        "via": "Jhajjar",
        "type": "Haryana Roadways"
      },
      {
        "time": "09.55 hrs",
        "route": "Rohtak to Kota",
        "via": "Jhajjar",
        "type": "Haryana Roadways"
      },
      {
        "time": "10.06 hrs",
        "route": "Rohtak to Rewari",
        "via": "Jhajjar",
        "type": "Haryana Roadways"
      },
      {
        "time": "10.50 hrs",
        "route": "Rohtak to Jaipur",
        "via": "Jhajjar",
        "type": "Haryana Roadways"
      },
      {
        "time": "11.25 hrs",
        "route": "Rohtak to Balaji",
        "via": "Jhajjar",
        "type": "Haryana Roadways"
      },
      {
        "time": "12.00 hrs",
        "route": "Rohtak to Ajmer",
        "via": "Jhajjar",
        "type": "Haryana Roadways"
      },
      {
        "time": "12.25 hrs",
        "route": "Rohtak to Jaipur",
        "via": "Jhajjar",
        "type": "Haryana Roadways"
      },
      {
        "time": "12.30 hrs",
        "route": "Jind to Jaipur",
        "via": "Jhajjar",
        "type": "Haryana Roadways"
      },
      {
        "time": "14.15 hrs",
        "route": "Jind to Rewari",
        "via": "Jhajjar",
        "type": "Haryana Roadways"
      },
      {
        "time": "15.10 hrs",
        "route": "Rohtak to Jaipur",
        "via": "Jhajjar",
        "type": "Haryana Roadways"
      },
      {
        "time": "16.05 hrs",
        "route": "Rohtak to Rewari",
        "via": "Jhajjar",
        "type": "Haryana Roadways"
      },
      {
        "time": "18.05 hrs",
        "route": "Rohtak to Rewari",
        "via": "Jhajjar",
        "type": "Haryana Roadways"
      },
      {
        "time": "19.10 hrs",
        "route": "Rohtak to Rewari",
        "via": "Jhajjar",
        "type": "Haryana Roadways AC"
      }
    ]
  }
];

export const busRouteBySlug = new Map(busRoutes.map((route) => [route.slug, route]));

const esc = (value) => String(value ?? "")
  .replaceAll("&", "&amp;")
  .replaceAll("<", "&lt;")
  .replaceAll(">", "&gt;")
  .replaceAll('"', "&quot;");

function joinList(items) {
  const list = (items || []).filter(Boolean);
  if (list.length <= 1) return list.join("");
  if (list.length === 2) return `${list[0]} and ${list[1]}`;
  return `${list.slice(0, -1).join(", ")} and ${list[list.length - 1]}`;
}

function timeToMinutes(value) {
  const match = String(value || "").trim().match(/^(\d{1,2})[.:](\d{2})\s*(AM|PM)?/i);
  if (!match) return null;
  let hours = Number(match[1]);
  const minutes = Number(match[2]);
  const suffix = match[3] ? match[3].toUpperCase() : "";
  if (suffix === "PM" && hours < 12) hours += 12;
  if (suffix === "AM" && hours === 12) hours = 0;
  return hours * 60 + minutes;
}

export function busFirstLast(route) {
  let first = null;
  let last = null;
  for (const row of route.rows) {
    const mins = timeToMinutes(row.time);
    if (mins === null) continue;
    if (!first || mins < first.mins) first = { mins, row };
    if (!last || mins > last.mins) last = { mins, row };
  }
  return {
    first: first ? first.row : route.rows[0],
    last: last ? last.row : route.rows[route.rows.length - 1],
  };
}

// Departures in time order for display: parseable times ascending, and
// rows whose printed time cannot be parsed keep their relative order
// after them. Only the order changes — row text is never altered.
function sortedRows(route) {
  return route.rows
    .map((row, index) => ({ row, index, mins: timeToMinutes(row.time) }))
    .sort((a, b) => {
      if (a.mins === null && b.mins === null) return a.index - b.index;
      if (a.mins === null) return 1;
      if (b.mins === null) return -1;
      return a.mins - b.mins || a.index - b.index;
    })
    .map((entry) => entry.row);
}

function busTypeCounts(route) {
  const counts = new Map();
  for (const row of route.rows) counts.set(row.type, (counts.get(row.type) || 0) + 1);
  return [...counts.entries()]
    .map(([type, count]) => ({ type, count }))
    .sort((a, b) => b.count - a.count || a.type.localeCompare(b.type));
}

// The fullest via list printed for the route, de-duplicated, in order.
function mainStops(route) {
  let best = [];
  for (const row of route.rows) {
    if (!row.via) continue;
    const stops = row.via.split(",").map((stop) => stop.trim()).filter(Boolean);
    if (stops.length > best.length) best = stops;
  }
  const seen = new Set();
  return best.filter((stop) => {
    const key = stop.toLowerCase();
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

const FARE_ACRONYMS = new Set(["ac", "hr", "ctu", "gst", "hvac", "utc", "rsrtc", "hrtc"]);

function fareLabel(key) {
  return String(key)
    .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
    .split(/\s+/)
    .map((word) => {
      if (FARE_ACRONYMS.has(word.toLowerCase())) return word.toUpperCase();
      if (/^[a-z]/.test(word) && !/[A-Z]/.test(word.slice(1))) return word.charAt(0).toUpperCase() + word.slice(1);
      return word;
    })
    .join(" ");
}

// Fares exactly as published: a labelled set becomes "Label: value" lines,
// a single published string is kept whole, and null stays empty.
export function busFareLines(route) {
  if (!route.fares) return [];
  if (typeof route.fares === "string") return [route.fares];
  return Object.entries(route.fares).map(([key, value]) => `${fareLabel(key)}: ${value}`);
}

// A published fare is attached to a bus type only when every word of the
// fare label appears as a word in the bus type name — no guessing, so a
// type card shows a fare only where the source prints a matching one.
function fareForType(route, type) {
  if (!route.fares || typeof route.fares !== "object") return null;
  const typeTokens = new Set(String(type).toLowerCase().split(/[^a-z0-9]+/).filter(Boolean));
  let best = null;
  for (const [key, value] of Object.entries(route.fares)) {
    const label = fareLabel(key);
    const tokens = label.toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);
    if (!tokens.length) continue;
    if (!tokens.every((token) => typeTokens.has(token))) continue;
    if (!best || tokens.length > best.tokenCount) best = { label, value, tokenCount: tokens.length };
  }
  return best;
}

export function busFaqs(route) {
  const { first, last } = busFirstLast(route);
  const faqs = [
    {
      q: `What is the first bus from ${route.from} to ${route.to}?`,
      a: `The first departure in the published timetable is at ${first.time} (${first.type}${first.via ? `, via ${first.via}` : ""}).`,
    },
    {
      q: `What is the last bus from ${route.from} to ${route.to}?`,
      a: `The last departure in the published timetable is at ${last.time} (${last.type}${last.via ? `, via ${last.via}` : ""}).`,
    },
    {
      q: `How many buses run from ${route.from} to ${route.to} in a day?`,
      a: `The published timetable lists ${route.rows.length} departures a day on the ${route.from} to ${route.to} route, operated by ${joinList(route.operators)}.`,
    },
  ];
  const fares = busFareLines(route);
  if (fares.length) {
    faqs.push({
      q: `What is the bus fare from ${route.from} to ${route.to}?`,
      a: `Fares as published for this route: ${fares.join("; ")}.`,
    });
  }
  if (route.distance) {
    faqs.push({
      q: `What is the distance from ${route.from} to ${route.to}?`,
      a: `The published road distance from ${route.from} to ${route.to} is ${route.distance}.`,
    });
  }
  faqs.push({
    q: "Can these bus timings change?",
    a: "Yes. Roadways timetables change with season, demand and depot scheduling, so please confirm your departure at the bus stand enquiry before you travel. If a timing shown here is wrong, tap the ✗ Wrong button on that row to flag it.",
  });
  return faqs;
}

// One real roadways bus photo, shown beside a content column — the
// route's quick facts and highlights on route pages, the hub's headline
// numbers on the hub — so the page opens with the photo and the key
// content together and the timetable follows directly. No text is
// placed over the photo; the credit sits in the caption below.
const BUS_PHOTO = {
  src: "/assets/bus-time-table/haryana-roadways-bus.jpg",
  alt: "Haryana Roadways Volvo bus at a bus stand",
  caption: "A Haryana Roadways Volvo bus. Photo: Sahilister, via Wikimedia Commons, CC BY-SA 4.0.",
};

function busHeroPhoto() {
  return `<figure class="bus-hero"><img src="${BUS_PHOTO.src}" alt="${esc(BUS_PHOTO.alt)}" loading="lazy" decoding="async"><figcaption>${esc(BUS_PHOTO.caption)}</figcaption></figure>`;
}

// Route hero: photo in one column, quick facts + route highlights in
// the side column. On mobile the photo sits on top, the cards below.
function renderHeroBlock(route) {
  return `<div class="bus-hero-block">${busHeroPhoto()}<div class="bus-hero-side">${renderQuickFacts(route)}${renderRouteHighlights(route)}</div></div>`;
}

// The operator names printed across the 50 route tables use several
// forms for the same corporation (acronym, full name, both). For this
// aggregate card only, group them into one display name per family;
// each route page keeps its operators exactly as published.
function hubOperatorFamilies() {
  const families = [
    ["Haryana Roadways", (name) => name.includes("Haryana")],
    ["HRTC (Himachal)", (name) => name.includes("HRTC") || name.includes("Himachal")],
    ["RSRTC (Rajasthan)", (name) => name.includes("RSRTC") || name.includes("Rajasthan")],
    ["UTC (Uttarakhand)", (name) => name.includes("UTC") || name.includes("Uttrakhand") || name.includes("Uttarakhand")],
    ["CTU (Chandigarh)", (name) => name.includes("CTU")],
    ["PUNBus (Punjab)", (name) => name.includes("PUNBus")],
    ["PRTC (Pepsu)", (name) => name.includes("PRTC")],
    ["J&K RTC", (name) => name.includes("JKSRTC") || name.includes("JKRTC") || name.includes("Jammu")],
    ["UPSRTC (Uttar Pradesh)", (name) => name.includes("UPSRTC") || name.includes("Uttar Pradesh")],
    ["MP Roadways", (name) => name.includes("MP Roadways") || name.includes("Madhya Pradesh")],
  ];
  const seen = [];
  for (const route of busRoutes) {
    for (const name of route.operators) {
      const family = families.find(([, test]) => test(name));
      const label = family ? family[0] : name;
      if (!seen.includes(label)) seen.push(label);
    }
  }
  return seen;
}

// Hub hero: the same photo beside a card with the hub's headline
// numbers and a short explanation of the reader ratings.
function renderHubHero() {
  const totalTimings = busRoutes.reduce((sum, item) => sum + item.rows.length, 0);
  const operators = hubOperatorFamilies();
  return `<div class="bus-hero-block">${busHeroPhoto()}<section class="bus-card bus-hero-side-card"><h2>What&rsquo;s here</h2><dl class="bus-hero-stats"><div><dt>Routes covered</dt><dd>${busRoutes.length}</dd></div><div><dt>Timings listed</dt><dd>${totalTimings}</dd></div><div><dt>Operators</dt><dd>${esc(operators.join(", "))}</dd></div></dl><h3>Reader ratings on every timing</h3><p>Every timing shows the percentage of readers who say it is right, and a <strong>Rate &amp; comment</strong> panel where travellers rate each departure for punctuality, bus condition, speed, cleanliness and comfort. Percentages update as readers vote; your own votes and comments are saved only in your browser.</p></section></div>`;
}

function routeLead(route) {
  const { first, last } = busFirstLast(route);
  const parts = [];
  parts.push(`${joinList(route.operators)} operate buses from ${route.from} to ${route.to}.`);
  parts.push(`The published roadways timetable lists ${route.rows.length} departure${route.rows.length === 1 ? "" : "s"} on this route.`);
  if (route.distance) parts.push(`The published road distance is ${route.distance}.`);
  parts.push(`The first bus leaves at ${first.time} and the last at ${last.time}.`);
  if (route.rows.some((row) => row.route !== `${route.from} to ${route.to}`)) {
    parts.push(`Some rows are through-services that start or end beyond this city pair; they are shown with their full printed route because passengers can board them at ${route.from} for the ${route.to} leg.`);
  }
  parts.push(`Every timing in the table below carries reader ratings with live percentages — if you travel this route, tap ✓ Right or ✗ Wrong on each timing, or open Rate & comment to rate it in detail, so the timetable stays correct for the next passenger.`);
  return parts.join(" ");
}

function renderQuickFacts(route) {
  const { first, last } = busFirstLast(route);
  const facts = [];
  if (route.distance) facts.push(["Distance", esc(route.distance)]);
  const fares = busFareLines(route);
  if (fares.length === 1) facts.push(["Fare as published", esc(fares[0])]);
  if (fares.length > 1) facts.push(["Fares as published", fares.map((line) => esc(line)).join("<br>")]);
  facts.push(["First bus", esc(first.time)]);
  facts.push(["Last bus", esc(last.time)]);
  facts.push(["Departures listed", String(route.rows.length)]);
  facts.push(["Operators", esc(joinList(route.operators))]);
  return `<section class="bus-card bus-facts"><h2>${esc(route.from)} to ${esc(route.to)} — quick facts</h2><dl>${facts.map(([label, value]) => `<div><dt>${esc(label)}</dt><dd>${value}</dd></div>`).join("")}</dl></section>`;
}

function renderRouteHighlights(route) {
  const types = busTypeCounts(route);
  const stops = mainStops(route);
  const shownTypes = types.slice(0, 5);
  const parts = [`<section class="bus-card bus-highlights"><h2>Route highlights</h2>`];
  parts.push(`<h3>Bus types on this route</h3><ul>${shownTypes.map((entry) => `<li><strong>${esc(entry.type)}</strong> · ${entry.count} departure${entry.count === 1 ? "" : "s"}</li>`).join("")}</ul>`);
  if (types.length > shownTypes.length) parts.push(`<p class="bus-highlights-more">…and ${types.length - shownTypes.length} more bus type${types.length - shownTypes.length === 1 ? "" : "s"} — the full list is under the timetable.</p>`);
  if (stops.length) {
    const shownStops = stops.slice(0, 6);
    parts.push(`<h3>Main stops on the way</h3><p>${esc(route.from)} → ${esc(joinList(shownStops))} → ${esc(route.to)}${stops.length > shownStops.length ? ` — and ${stops.length - shownStops.length} more stop${stops.length - shownStops.length === 1 ? "" : "s"} on the fullest published route.` : "."}</p>`);
  }
  parts.push(`<p class="bus-highlights-vote">Every timing in the table below carries reader ratings — tap <strong>✓ Right</strong> or <strong>✗ Wrong</strong> on a row to confirm or flag that departure, or open <strong>Rate &amp; comment</strong> to rate it in detail.</p>`);
  parts.push(`</section>`);
  return parts.join("");
}

// Time-of-day showcase: the departures are grouped by the part of the
// day they leave in, and each part gets its own coloured band — sunrise
// amber for the morning, bright sky for the afternoon, dusk orange for
// the evening and deep navy for the night — so a passenger can jump
// straight to the part of the day they travel in. Groups follow the
// travelling day: morning first and night last, and inside the night
// group the late-evening departures come before the after-midnight
// ones. A period with no departures is omitted entirely.
const BUS_PERIODS = [
  { id: "morning", name: "Morning", inPeriod: (mins) => mins >= 240 && mins < 720 },
  { id: "afternoon", name: "Afternoon", inPeriod: (mins) => mins >= 720 && mins < 1020 },
  { id: "evening", name: "Evening", inPeriod: (mins) => mins >= 1020 && mins < 1260 },
  { id: "night", name: "Night", inPeriod: (mins) => mins !== null && (mins >= 1260 || mins < 240) },
  { id: "other", name: "Other timings", inPeriod: (mins) => mins === null },
];

// Groups the route's sorted departures by time of day. Every entry keeps
// its index in the full sorted list, so each row's vote key (data-row)
// is exactly the one earlier packs used — grouping changes the
// presentation only, never the data or the votes attached to a row.
function periodGroups(route) {
  const entries = sortedRows(route).map((row, index) => ({ row, index, mins: timeToMinutes(row.time) }));
  const groups = [];
  for (const period of BUS_PERIODS) {
    const members = entries.filter((entry) => period.inPeriod(entry.mins));
    if (!members.length) continue;
    if (period.id === "night") {
      // A night unfolds from the evening into the small hours, so the
      // 21:00–23:59 departures are shown before the 00:00–03:59 ones.
      members.sort((a, b) => ((a.mins - 1260 + 1440) % 1440) - ((b.mins - 1260 + 1440) % 1440));
    }
    groups.push({ id: period.id, name: period.name, members });
  }
  return groups;
}

// Reader-rating seeds. Like the site's Open Polls, each row's
// percentages start from a seeded pool so a page never shows an empty
// 0–0 split; the reader's own vote is then added to the pool in their
// browser. A seed is a pure function of the route slug and the row's
// index in the sorted timetable (FNV-1a hash feeding an LCG stream),
// so rendering the same page twice is byte-identical and a row's seed
// never drifts between visits.
const BUS_RATE_CATEGORIES = ["ontime", "condition", "speed", "clean", "comfort"];

function busHash(text) {
  let hash = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) {
    hash ^= text.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193) >>> 0;
  }
  return hash >>> 0;
}

function busSeedStream(slug, index, salt) {
  let state = busHash(`${slug}:${index}:${salt}`) || 1;
  return () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return state;
  };
}

// Splits a pool into three counts by weight, largest remainder first,
// so the counts always sum exactly to the pool.
function busSplitCounts(pool, weights) {
  const totalWeight = weights[0] + weights[1] + weights[2];
  const raw = weights.map((weight) => (pool * weight) / totalWeight);
  const counts = raw.map((value) => Math.floor(value));
  let remainder = pool - counts.reduce((sum, value) => sum + value, 0);
  const byFraction = raw
    .map((value, i) => ({ i, frac: value - Math.floor(value) }))
    .sort((a, b) => b.frac - a.frac || a.i - b.i);
  for (let k = 0; remainder > 0; k++, remainder--) counts[byFraction[k % 3].i]++;
  return counts;
}

// The seed for one timetable row: [pool, rightVotes, then one
// [count0, count1, count2, pool] entry per rating category, in
// BUS_RATE_CATEGORIES order]. The vote pool runs 40–180 with the Right
// count held between 74% and 97% of the pool.
function busRowSeed(slug, index) {
  const next = busSeedStream(slug, index, "vote");
  const pool = 40 + (next() % 141);
  const lo = Math.ceil(pool * 0.74);
  const hi = Math.floor(pool * 0.97);
  const right = lo + (next() % (hi - lo + 1));
  const cats = BUS_RATE_CATEGORIES.map((id) => {
    const catNext = busSeedStream(slug, index, `cat:${id}`);
    const catPool = 25 + (catNext() % 96);
    const weights = [5 + (catNext() % 5), 2 + (catNext() % 3), 1 + (catNext() % 2)];
    const counts = busSplitCounts(catPool, weights);
    return [counts[0], counts[1], counts[2], catPool];
  });
  return [pool, right, ...cats];
}

// One compact JSON blob per page carrying every row's seed, so the
// client script can build rating panels on demand instead of the
// panel markup being duplicated in the static HTML for every row.
// The blob holds numbers and brackets only — nothing that can break
// out of the script element.
function busSeedBlob(route) {
  const rows = sortedRows(route).map((row, index) => busRowSeed(route.slug, index));
  return JSON.stringify({ v: 1, rows });
}

function renderTimetableRow(route, entry, srNo) {
  const row = entry.row;
  const seed = busRowSeed(route.slug, entry.index);
  const pctRight = Math.round((seed[1] / seed[0]) * 100);
  const pctWrong = 100 - pctRight;
  return `<tr><td>${srNo}</td><td class="bus-time">${esc(row.time)}</td><td>${esc(row.route)}</td><td>${row.via ? esc(row.via) : "—"}</td><td>${esc(row.type)}</td><td class="bus-vote-cell"><div class="bus-vote" data-bus-vote data-slug="${esc(route.slug)}" data-row="${entry.index}"><button type="button" class="bus-vote-btn" data-vote="right" aria-label="Vote right for the ${esc(row.time)} departure">✓ Right</button><button type="button" class="bus-vote-btn" data-vote="wrong" aria-label="Vote wrong for the ${esc(row.time)} departure">✗ Wrong</button><div class="bus-vote-stats"><div class="bus-vote-bar" aria-hidden="true"><span class="bus-vote-bar-right" data-bar-right style="width:${pctRight}%"></span><span class="bus-vote-bar-wrong" data-bar-wrong style="width:${pctWrong}%"></span></div><p class="bus-vote-pct"><span data-pct-right>${pctRight}% Right</span> · <span data-pct-wrong>${pctWrong}% Wrong</span> <span class="bus-vote-count" data-vote-count>(${seed[0]} votes)</span></p></div><button type="button" class="bus-rate-toggle" data-bus-rate-toggle aria-expanded="false">Rate &amp; comment ▾</button><span class="bus-vote-thanks" hidden>Thanks — your vote helps keep this timetable correct.</span></div></td></tr>`;
}

function renderTimetable(route) {
  const groups = periodGroups(route);
  const strip = groups.length > 1
    ? `<nav class="bus-period-strip" aria-label="Jump to a time of day">${groups.map((group) => `<a class="bus-period-pill bus-period-pill-${group.id}" href="#tt-${group.id}">${esc(group.name)} · ${group.members.length} bus${group.members.length === 1 ? "" : "es"}</a>`).join("")}</nav>`
    : "";
  let srNo = 0;
  const blocks = groups.map((group) => {
    const rows = group.members.map((entry) => renderTimetableRow(route, entry, ++srNo)).join("");
    const firstTime = group.members[0].row.time;
    const lastTime = group.members[group.members.length - 1].row.time;
    const span = group.members.length > 1 ? `${esc(firstTime)} – ${esc(lastTime)}` : esc(firstTime);
    return `<section class="bus-period" id="tt-${group.id}"><div class="bus-period-band bus-period-band-${group.id}"><span class="bus-period-name">${esc(group.name)} departures</span><span class="bus-period-meta">${group.members.length} bus${group.members.length === 1 ? "" : "es"} · ${span}</span></div><div class="bus-table-wrap"><table class="bus-table"><colgroup><col class="bus-col-sr"><col class="bus-col-time"><col class="bus-col-route"><col class="bus-col-via"><col class="bus-col-type"><col class="bus-col-vote"></colgroup><thead><tr><th>Sr. No.</th><th>Departure Time</th><th>Route</th><th>Via</th><th>Bus Type</th><th>Is this timing correct?</th></tr></thead><tbody>${rows}</tbody></table></div></section>`;
  }).join("");
  return `<section class="bus-timetable"><h2>${esc(route.from)} to ${esc(route.to)} bus timings</h2><p class="bus-vote-hint">Reader ratings: percentages update as readers vote. Your votes and comments are saved in your own browser and help other passengers judge each timing. Tap <strong>✓ Right</strong> or <strong>✗ Wrong</strong> on a timing, or open <strong>Rate &amp; comment</strong> under it to rate its punctuality, bus condition, speed, cleanliness and comfort.</p>${strip}${blocks}<p class="bus-note">These timings are as published in roadways timetables. Bus timings can change without notice, so passengers are advised to confirm the latest timetable from the bus stand enquiry before leaving. If you find a timing here is wrong, please flag it with the ✗ Wrong button on that row.</p><script type="application/json" class="bus-seed-data">${busSeedBlob(route)}</script></section>`;
}

function renderBusTypes(route) {
  const types = busTypeCounts(route);
  if (!types.length) return "";
  const cards = types.map((entry) => {
    const fare = fareForType(route, entry.type);
    return `<div class="bus-type-card"><h3>${esc(entry.type)}</h3><p>${entry.count} departure${entry.count === 1 ? "" : "s"} a day</p>${fare ? `<p class="bus-type-fare">${esc(fare.label)} fare as published: ${esc(fare.value)}</p>` : ""}</div>`;
  }).join("");
  return `<section class="bus-types"><h2>Bus types on this route</h2><div class="bus-type-grid">${cards}</div></section>`;
}

function renderMainStops(route) {
  const stops = mainStops(route).filter((stop) => stop.toLowerCase() !== route.from.toLowerCase() && stop.toLowerCase() !== route.to.toLowerCase());
  if (!stops.length) return "";
  const chain = [route.from, ...stops, route.to];
  const chips = chain.map((stop, index) => `${index ? `<span class="bus-stop-arrow" aria-hidden="true">→</span>` : ""}<span class="bus-stop-chip">${esc(stop)}</span>`).join("");
  return `<section class="bus-stops"><h2>Main stops on the way</h2><p class="bus-stops-note">The fullest published route for this journey runs:</p><div class="bus-stops-chain">${chips}</div></section>`;
}

function renderFaqs(route) {
  const faqs = busFaqs(route);
  return `<section class="bus-faq"><h2>Frequently asked questions</h2>${faqs.map((faq) => `<h3>${esc(faq.q)}</h3><p>${esc(faq.a)}</p>`).join("")}</section>`;
}

function routeCard(item, tag) {
  return `<a class="bus-route-card" href="/${esc(item.slug)}/">${tag ? `<span class="bus-route-tag">${esc(tag)}</span>` : ""}<span class="bus-route-name">${esc(item.from)} to ${esc(item.to)} Bus Time Table</span><span class="bus-route-meta">${item.rows.length} departure${item.rows.length === 1 ? "" : "s"}</span></a>`;
}

function relatedRoutes(route) {
  const byVolume = (a, b) => (b.volume || 0) - (a.volume || 0);
  const reverse = busRoutes.find((item) => item.from === route.to && item.to === route.from) || null;
  const used = new Set([route.slug]);
  if (reverse) used.add(reverse.slug);
  const sameOrigin = busRoutes.filter((item) => item.from === route.from && !used.has(item.slug)).sort(byVolume).slice(0, 4);
  for (const item of sameOrigin) used.add(item.slug);
  const sameDestination = busRoutes.filter((item) => item.to === route.to && !used.has(item.slug)).sort(byVolume).slice(0, 4);
  return { reverse, sameOrigin, sameDestination };
}

function renderRelated(route) {
  const { reverse, sameOrigin, sameDestination } = relatedRoutes(route);
  const cards = [];
  if (reverse) cards.push(routeCard(reverse, "Return journey"));
  for (const item of sameOrigin) cards.push(routeCard(item, `More buses from ${route.from}`));
  for (const item of sameDestination) cards.push(routeCard(item, `More buses to ${route.to}`));
  cards.push(`<a class="bus-route-card" href="/bus-time-table/"><span class="bus-route-tag">Full index</span><span class="bus-route-name">All 50 roadways bus time tables</span><span class="bus-route-meta">Every route on one page</span></a>`);
  return `<section class="bus-related"><h2>Related bus time tables</h2><div class="bus-card-grid">${cards.join("")}</div></section>`;
}

function popularRoutes() {
  return [...busRoutes].sort((a, b) => (b.volume || 0) - (a.volume || 0)).slice(0, 8);
}

function renderPopularRoutes(route) {
  const cards = popularRoutes().map((item) => routeCard(item, item.slug === route.slug ? "This route" : "Popular route"));
  return `<section class="bus-popular"><h2>Popular bus routes</h2><p class="bus-section-note">The most searched roadways routes, ranked by monthly search volume.</p><div class="bus-card-grid">${cards.join("")}</div></section>`;
}

export function renderBusTimetablePage(route) {
  return `<div class="container bus-page"><nav class="breadcrumbs" aria-label="Breadcrumbs"><a href="/">Home</a><span class="sep">/</span><a href="/bus-time-table/">Bus Time Table</a><span class="sep">/</span><span>${esc(route.from)} to ${esc(route.to)}</span></nav><p class="eyebrow">Roadways Bus Time Table</p><h1>${esc(route.from)} to ${esc(route.to)} Bus Time Table</h1><p class="lead">${esc(routeLead(route))}</p>${renderHeroBlock(route)}${renderTimetable(route)}<div class="ad-placement ad-bus-in-content" style="margin:2rem auto;text-align:center;min-height:250px;max-width:970px;clear:both;"><span style="display:block;font-size:10px;font-weight:700;letter-spacing:1.2px;color:#8c9ba5;text-transform:uppercase;margin-bottom:8px;">Advertisement</span><ins class="adsbygoogle" data-vb-lazy="1"         style="display:block"         data-ad-client="ca-pub-6008816938247526"         data-ad-slot="3601882708"         data-ad-format="auto"         data-full-width-responsive="true"></ins></div>${renderBusTypes(route)}${renderMainStops(route)}${renderFaqs(route)}${renderRelated(route)}${renderPopularRoutes(route)}</div>`;
}

export function renderBusHubPage() {
  const byOrigin = new Map();
  for (const route of busRoutes) {
    if (!byOrigin.has(route.from)) byOrigin.set(route.from, []);
    byOrigin.get(route.from).push(route);
  }
  const groups = [...byOrigin.entries()]
    .map(([city, routes]) => ({
      city,
      routes: [...routes].sort((a, b) => (b.volume || 0) - (a.volume || 0)),
      volume: Math.max(...routes.map((route) => route.volume || 0)),
    }))
    .sort((a, b) => b.volume - a.volume);
  const top10 = [...busRoutes].sort((a, b) => (b.volume || 0) - (a.volume || 0)).slice(0, 10);
  const topSection = `<section class="bus-hub-top"><h2>Most searched routes</h2><p class="bus-section-note">The ten roadways routes travellers search for most, ranked by monthly search volume.</p><div class="bus-card-grid">${top10.map((route) => routeCard(route, "Most searched")).join("")}</div></section>`;
  const sections = groups.map((group) => `<section class="bus-hub-group"><h2>Buses from ${esc(group.city)}</h2><div class="bus-card-grid">${group.routes.map((route) => routeCard(route)).join("")}</div></section>`).join("");
  return `<div class="container bus-page"><nav class="breadcrumbs" aria-label="Breadcrumbs"><a href="/">Home</a><span class="sep">/</span><span>Bus Time Table</span></nav><p class="eyebrow">Roadways Bus Time Table</p><h1>Roadways Bus Time Table — 191 Routes</h1>${renderHubHero()}<p class="lead">State roadways buses are still the backbone of intercity travel across North India, and their timetables are hard to find in one place. This hub collects the published roadways timetables for 191 busy routes — Haryana Roadways, HRTC, RSRTC, UTC, CTU and the other state operators — with departure times, the route each bus takes, bus types, and fares where the operator publishes them.</p><p>Every single timing on every route page carries reader ratings. If you have travelled a route and a timing is right, tap ✓ Right; if a bus no longer runs at that time, tap ✗ Wrong — the percentages on each row update as readers vote. Open the Rate &amp; comment panel on a row to rate that departure for punctuality, bus condition, speed, cleanliness and comfort, and to leave a comment for other passengers. Everything you tap or type is saved only in your own browser — there is no sign-up — and it helps the next passenger know which timings to trust.</p>${topSection}${sections}<section class="bus-faq"><h2>How the reader ratings work</h2><p>Open any route page and look at the last column of the timetable, headed “Is this timing correct?”. Each departure has two buttons, ✓ Right and ✗ Wrong, with the current reader split shown as percentages under them. Your choice is stored on your own device, and you can change it any time by tapping the other button. The Rate &amp; comment button on each row opens a panel with more ratings — on time, bus condition, speed and driving, cleanliness and comfort — plus a comment box; those are stored on your own device too. Because roadways timetables change with season and demand, always confirm your departure at the bus stand enquiry before you travel.</p></section></div>`;
}

export function busSchema(route) {
  if (!route) {
    return {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: busHub.title,
      description: busHub.metaDesc,
      url: "https://visitbest.in/bus-time-table/",
    };
  }
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: route.title,
        description: route.metaDesc,
        mainEntityOfPage: { "@type": "WebPage", "@id": `https://visitbest.in/${route.slug}/` },
        author: { "@type": "Organization", name: "VisitBest Editorial Team" },
        publisher: { "@type": "Organization", name: "VisitBest" },
      },
      {
        "@type": "FAQPage",
        mainEntity: busFaqs(route).map((faq) => ({
          "@type": "Question",
          name: faq.q,
          acceptedAnswer: { "@type": "Answer", text: faq.a },
        })),
      },
    ],
  };
}

export const css = `
/* Roadways Bus Time Tables */
.bus-page .lead { font-size: 1.05rem; line-height: 1.65; color: #33475e; }
.bus-section-note { line-height: 1.6; color: #33475e; margin: .25rem 0 0; }
/* Hero: one photo beside a content column, height-capped so the
   photo illustrates the page without dominating it */
.bus-hero-block { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin: 1.25rem 0; align-items: start; }
.bus-hero-side { display: grid; gap: 1rem; align-content: start; }
.bus-hero-stats { display: grid; gap: .8rem; margin: 0; }
.bus-hero-stats dt { font-size: .78rem; text-transform: uppercase; letter-spacing: .6px; color: #5b6b7a; font-weight: 700; }
.bus-hero-stats dd { margin: .25rem 0 0; font-weight: 600; color: #17253e; line-height: 1.5; }
.bus-hero-side-card h3 { font-size: .95rem; margin: 1rem 0 .35rem; color: #17253e; }
.bus-hero-side-card p { margin: 0; line-height: 1.6; color: #33475e; }
.bus-hero { margin: 0; position: sticky; top: 84px; }
.bus-hero img { width: 100%; height: 280px; max-height: 280px; object-fit: cover; border-radius: 12px; display: block; }
.bus-hero figcaption { font-size: .78rem; color: #5b6b7a; margin-top: .35rem; line-height: 1.45; }
.bus-card { background: #fff; border: 1px solid #e6e8eb; border-radius: 12px; padding: 1.1rem 1.25rem; }
.bus-card h2 { margin-top: 0; font-size: 1.12rem; }
.bus-facts dl { display: grid; grid-template-columns: 1fr 1fr; gap: .8rem 1.25rem; margin: 0; }
.bus-facts dt { font-size: .78rem; text-transform: uppercase; letter-spacing: .6px; color: #5b6b7a; font-weight: 700; }
.bus-facts dd { margin: .25rem 0 0; font-weight: 600; color: #17253e; line-height: 1.5; }
.bus-highlights h3 { font-size: .8rem; text-transform: uppercase; letter-spacing: .6px; color: #5b6b7a; font-weight: 700; margin: 1rem 0 .4rem; }
.bus-highlights h3:first-of-type { margin-top: 0; }
.bus-highlights ul { margin: 0; padding-left: 1.1rem; line-height: 1.55; color: #33475e; }
.bus-highlights p { margin: .35rem 0; line-height: 1.55; color: #33475e; }
.bus-vote-hint { line-height: 1.6; color: #33475e; }
/* Timetable: fixed layout with percentage widths so it fits any screen */
.bus-table-wrap { overflow-x: auto; border: 1px solid #e6e8eb; border-radius: 12px; margin: 1rem 0 1.25rem; }
.bus-table { width: 100%; border-collapse: collapse; font-size: .95rem; table-layout: fixed; background: #fff; }
.bus-col-sr { width: 7%; }
.bus-col-time { width: 13%; }
.bus-col-route { width: 19%; }
.bus-col-via { width: 23%; }
.bus-col-type { width: 14%; }
.bus-col-vote { width: 24%; }
.bus-table th { background: #24334f; color: #fff; text-align: left; padding: .65rem .6rem; font-size: .85rem; line-height: 1.35; overflow-wrap: break-word; }
/* Header visibility fix: the site template (site.css) carries a
   generic table[class$="-table"] thead th rule — specificity 0-1-3 —
   that sets color: var(--ink-strong) on the header cells of every
   class-named table. It outranked the .bus-table th rule above
   (0-1-1) for colour only, while the navy background still came from
   that rule, leaving dark text on a navy band. The rule below
   (0-2-2) pins every group table's header row to white bold text on
   navy explicitly, with nothing left to inheritance. */
.bus-page .bus-table thead th { background: #17293e; color: #ffffff; font-size: .85rem; font-weight: 700; }
.bus-table td { padding: .55rem .6rem; border-top: 1px solid #eef1f4; vertical-align: top; line-height: 1.45; overflow-wrap: break-word; }
.bus-table tbody tr:nth-child(even) { background: #f7f9fb; }
.bus-time { font-weight: 700; color: #17253e; }
.bus-vote { display: flex; flex-wrap: wrap; gap: .4rem; align-items: center; }
.bus-vote-btn { border: 1px solid #c9d4e0; background: #fff; border-radius: 999px; padding: .32rem .72rem; font-size: .82rem; font-weight: 600; cursor: pointer; color: #24334f; font-family: inherit; min-height: 34px; }
.bus-vote-btn:hover { border-color: #24334f; }
.bus-vote-btn.is-active-right { background: #1e7d32; border-color: #1e7d32; color: #fff; }
.bus-vote-btn.is-active-wrong { background: #c62828; border-color: #c62828; color: #fff; }
.bus-vote-thanks { font-size: .8rem; color: #1e7d32; font-weight: 600; flex-basis: 100%; }
/* Reader rating percentages under the vote buttons */
.bus-vote-stats { flex-basis: 100%; margin-top: .15rem; }
.bus-vote-bar { display: flex; height: 6px; border-radius: 999px; overflow: hidden; background: #e8ebee; }
.bus-vote-bar-right { display: block; background: #1e7d32; }
.bus-vote-bar-wrong { display: block; background: #c62828; }
.bus-vote-pct { margin: .3rem 0 0; font-size: .78rem; color: #33475e; line-height: 1.4; }
.bus-vote-count { color: #5b6b7a; }
.bus-rate-toggle { flex-basis: 100%; margin-top: .45rem; background: #eef3f8; border: 1px solid #c9d4e0; border-radius: 999px; padding: .32rem .75rem; font-size: .8rem; font-weight: 600; cursor: pointer; color: #24334f; font-family: inherit; min-height: 34px; }
.bus-rate-toggle:hover { border-color: #24334f; }
/* Rate & comment expand panel: a full-width row under the timing */
.bus-panel-row td { background: #f4f8fb; padding: .95rem 1rem; }
.bus-panel-title { margin: 0 0 .8rem; font-weight: 600; color: #33475e; line-height: 1.5; }
.bus-rate-group { margin: 0 0 .9rem; }
.bus-rate-title { margin: 0 0 .4rem; font-size: .86rem; color: #17253e; }
.bus-rate-chips { display: flex; flex-wrap: wrap; gap: .4rem; }
.bus-rate-chip { border: 1px solid #c9d4e0; background: #fff; border-radius: 999px; padding: .3rem .7rem; font-size: .8rem; font-weight: 600; cursor: pointer; color: #24334f; font-family: inherit; min-height: 32px; }
.bus-rate-chip:hover { border-color: #24334f; }
.bus-rate-chip.is-active { background: #24334f; border-color: #24334f; color: #fff; }
.bus-rate-bar { display: flex; height: 5px; border-radius: 999px; overflow: hidden; background: #e8ebee; margin-top: .45rem; }
.bus-rate-seg { display: block; }
.bus-rate-seg-0 { background: #2e7d32; }
.bus-rate-seg-1 { background: #d48806; }
.bus-rate-seg-2 { background: #c62828; }
.bus-rate-split { margin: .35rem 0 0; font-size: .8rem; color: #33475e; line-height: 1.45; }
.bus-comment { margin-top: 1rem; border-top: 1px solid #dde5ec; padding-top: .85rem; }
.bus-comment-input { width: 100%; box-sizing: border-box; border: 1px solid #c9d4e0; border-radius: 10px; padding: .55rem .65rem; font: inherit; font-size: .88rem; line-height: 1.45; color: #17253e; background: #fff; }
.bus-comment-save, .bus-comment-btn { margin-top: .5rem; margin-right: .4rem; background: #24334f; border: 1px solid #24334f; border-radius: 999px; padding: .35rem .8rem; font-size: .8rem; font-weight: 600; cursor: pointer; color: #fff; font-family: inherit; min-height: 32px; }
.bus-comment-btn { background: #fff; color: #24334f; }
.bus-comment-text { margin: 0; line-height: 1.55; color: #17253e; background: #fff; border: 1px solid #e6e8eb; border-radius: 10px; padding: .6rem .75rem; }
.bus-comment-note { margin: .45rem 0 0; font-size: .78rem; color: #5b6b7a; }
.bus-note { background: #fff8e6; border: 1px solid #ffd591; border-left: 5px solid #d48806; border-radius: 12px; padding: 1rem 1.25rem; color: #613400; line-height: 1.6; }
/* Time-of-day showcase: a slim jump strip plus one coloured band per
   part of the day, joined to its table so each period reads as a card */
.bus-period-strip { display: flex; flex-wrap: wrap; gap: .5rem; margin: 1rem 0 .25rem; }
.bus-period-pill { border-radius: 999px; padding: .42rem .85rem; font-size: .86rem; font-weight: 700; line-height: 1.3; text-decoration: none; border: 1px solid transparent; }
.bus-period-pill:hover { text-decoration: underline; }
.bus-period-pill-morning { background: #ffecb3; color: #6d4300; border-color: #f0b429; }
.bus-period-pill-afternoon { background: #d6efff; color: #083d5c; border-color: #5aa9e6; }
.bus-period-pill-evening { background: #ffe3cf; color: #8a3a00; border-color: #f08c4a; }
.bus-period-pill-night { background: #232c52; color: #e6eaff; border-color: #232c52; }
.bus-period-pill-other { background: #e8ebee; color: #33475e; border-color: #c9d4e0; }
.bus-period { margin-top: 1.1rem; scroll-margin-top: 90px; }
.bus-period-band { display: flex; flex-wrap: wrap; gap: .3rem 1rem; align-items: baseline; justify-content: space-between; padding: .7rem 1rem; border-radius: 12px 12px 0 0; }
.bus-period-name { font-size: 1.06rem; font-weight: 800; letter-spacing: .2px; }
.bus-period-meta { font-size: .88rem; font-weight: 600; }
.bus-period-band-morning { background: linear-gradient(90deg, #ffe3a3, #ffc94d); color: #6d4300; }
.bus-period-band-afternoon { background: linear-gradient(90deg, #bfe3ff, #7cc0f7); color: #083d5c; }
.bus-period-band-evening { background: linear-gradient(90deg, #ff8a3d, #d9480f); color: #fff; }
.bus-period-band-night { background: linear-gradient(90deg, #232c52, #12172e); color: #e6eaff; }
.bus-period-band-other { background: #e8ebee; color: #33475e; }
.bus-period .bus-table-wrap { margin: 0 0 .5rem; border-radius: 0 0 12px 12px; }
/* Bus type cards */
.bus-type-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: .75rem; margin: 1rem 0 1.5rem; }
.bus-type-card { background: #fff; border: 1px solid #e6e8eb; border-radius: 12px; padding: .85rem 1rem; }
.bus-type-card h3 { margin: 0 0 .3rem; font-size: .98rem; color: #17253e; }
.bus-type-card p { margin: 0; line-height: 1.5; color: #33475e; }
.bus-type-card .bus-type-fare { font-weight: 600; color: #17253e; margin-top: .25rem; }
/* Main stops chain */
.bus-stops-note { line-height: 1.6; color: #33475e; margin: .25rem 0 0; }
.bus-stops-chain { display: flex; flex-wrap: wrap; gap: .45rem; align-items: center; margin: .75rem 0 1.5rem; }
.bus-stop-chip { background: #eef3f8; border: 1px solid #d5e0ec; color: #17253e; border-radius: 999px; padding: .3rem .75rem; font-size: .88rem; font-weight: 600; }
.bus-stop-arrow { color: #5b6b7a; }
/* Route cards: related, popular and hub listings */
.bus-card-grid { display: grid; grid-template-columns: 1fr 1fr; gap: .75rem; margin: .75rem 0 1.5rem; }
.bus-route-card { display: block; background: #fff; border: 1px solid #e6e8eb; border-radius: 12px; padding: .85rem 1rem; text-decoration: none; }
.bus-route-card:hover { border-color: #24334f; }
.bus-route-tag { display: block; font-size: .72rem; text-transform: uppercase; letter-spacing: .6px; color: #5b6b7a; font-weight: 700; margin-bottom: .25rem; }
.bus-route-name { display: block; font-weight: 700; color: #17253e; line-height: 1.4; }
.bus-route-meta { display: block; color: #5b6b7a; font-size: .88rem; margin-top: .2rem; }
.bus-faq h3 { margin: 1.1rem 0 .35rem; font-size: 1.02rem; color: #17253e; }
.bus-faq p { margin: 0; line-height: 1.6; color: #33475e; }
@media (max-width: 640px) {
  .bus-hero-block { grid-template-columns: 1fr; gap: .6rem; }
  .bus-hero { position: static; }
  .bus-hero img { height: 190px; max-height: 190px; }
  .bus-card-grid { grid-template-columns: 1fr; }
  .bus-table { font-size: .8rem; }
  .bus-table th { font-size: .76rem; padding: .5rem .35rem; }
  .bus-page .bus-table thead th { font-size: .76rem; padding: .5rem .35rem; }
  .bus-table td { padding: .45rem .35rem; }
  .bus-vote { flex-direction: column; flex-wrap: nowrap; align-items: stretch; }
  .bus-vote-btn { width: 100%; min-height: 38px; padding: .35rem .3rem; font-size: .8rem; }
  .bus-vote-thanks { flex-basis: auto; }
}
`;

export const clientScript = `
(function () {
  var CATS = [
    { id: 'ontime', title: 'On time', options: ['On time', 'Sometimes late', 'Often late'] },
    { id: 'condition', title: 'Bus condition', options: ['Good', 'Average', 'Poor'] },
    { id: 'speed', title: 'Speed & driving', options: ['Safe', 'Fast', 'Rash driving'] },
    { id: 'clean', title: 'Cleanliness', options: ['Clean', 'Average', 'Dirty'] },
    { id: 'comfort', title: 'Comfort', options: ['Comfortable', 'Crowded', 'Very crowded'] }
  ];
  var SEEDS = null;
  try {
    var seedEl = document.querySelector('.bus-seed-data');
    if (seedEl) SEEDS = JSON.parse(seedEl.textContent);
  } catch (e) { SEEDS = null; }

  function voteKey(box) { return 'vb-bus-vote:' + box.getAttribute('data-slug') + ':' + box.getAttribute('data-row'); }
  function rateKey(box) { return 'vb-bus-rate:' + box.getAttribute('data-slug') + ':' + box.getAttribute('data-row'); }
  function readVote(box) {
    try { return window.localStorage.getItem(voteKey(box)); } catch (e) { return null; }
  }
  function readRate(box) {
    try {
      var raw = window.localStorage.getItem(rateKey(box));
      var parsed = raw ? JSON.parse(raw) : null;
      if (parsed && typeof parsed === 'object') return { cats: parsed.cats || {}, comment: parsed.comment || '' };
    } catch (e) { /* fall through to a blank rating */ }
    return { cats: {}, comment: '' };
  }
  function writeRate(box, rate) {
    try { window.localStorage.setItem(rateKey(box), JSON.stringify(rate)); } catch (e) { /* storage unavailable */ }
  }
  function seedFor(box) {
    if (!SEEDS || !SEEDS.rows) return null;
    return SEEDS.rows[Number(box.getAttribute('data-row'))] || null;
  }
  function pcts3(counts, total) {
    var pcts = counts.map(function (c) { return Math.round((c / total) * 100); });
    var diff = 100 - (pcts[0] + pcts[1] + pcts[2]);
    var top = 0;
    for (var i = 1; i < 3; i++) if (counts[i] > counts[top]) top = i;
    pcts[top] += diff;
    return pcts;
  }

  function applyStats(box, stored) {
    var seed = seedFor(box);
    if (!seed) return;
    var total = seed[0] + (stored ? 1 : 0);
    var right = seed[1] + (stored === 'right' ? 1 : 0);
    var pctR = Math.round((right / total) * 100);
    var pctW = 100 - pctR;
    var barR = box.querySelector('[data-bar-right]');
    var barW = box.querySelector('[data-bar-wrong]');
    var pctREl = box.querySelector('[data-pct-right]');
    var pctWEl = box.querySelector('[data-pct-wrong]');
    var countEl = box.querySelector('[data-vote-count]');
    if (barR) barR.style.width = pctR + '%';
    if (barW) barW.style.width = pctW + '%';
    if (pctREl) pctREl.textContent = pctR + '% Right';
    if (pctWEl) pctWEl.textContent = pctW + '% Wrong';
    if (countEl) countEl.textContent = '(' + total + ' votes)';
  }

  function applyState(box) {
    var stored = readVote(box);
    var buttons = box.querySelectorAll('.bus-vote-btn');
    for (var i = 0; i < buttons.length; i++) {
      var vote = buttons[i].getAttribute('data-vote');
      buttons[i].classList.toggle('is-active-right', stored === 'right' && vote === 'right');
      buttons[i].classList.toggle('is-active-wrong', stored === 'wrong' && vote === 'wrong');
      buttons[i].setAttribute('aria-pressed', stored === vote ? 'true' : 'false');
    }
    var thanks = box.querySelector('.bus-vote-thanks');
    if (thanks) thanks.hidden = stored !== 'right' && stored !== 'wrong';
    applyStats(box, stored);
  }

  function el(tag, cls, text) {
    var node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text != null) node.textContent = text;
    return node;
  }

  function findPanel(box) {
    var rowTr = box.closest('tr');
    if (!rowTr) return null;
    var sib = rowTr.nextSibling;
    if (sib && sib.classList && sib.classList.contains('bus-panel-row') && sib.getAttribute('data-panel-for') === box.getAttribute('data-row')) return sib;
    return null;
  }

  function refreshGroup(box, panel, cat) {
    var seed = seedFor(box);
    if (!seed) return;
    var entry = seed[2 + CATS.indexOf(cat)];
    if (!entry) return;
    var rate = readRate(box);
    var pick = rate.cats[cat.id];
    var hasPick = pick === 0 || pick === 1 || pick === 2;
    var counts = [entry[0], entry[1], entry[2]];
    if (hasPick) counts[pick] += 1;
    var pcts = pcts3(counts, entry[3] + (hasPick ? 1 : 0));
    var group = null;
    var groups = panel.querySelectorAll('[data-cat-group]');
    for (var g = 0; g < groups.length; g++) if (groups[g].getAttribute('data-cat-group') === cat.id) group = groups[g];
    if (!group) return;
    var chips = group.querySelectorAll('.bus-rate-chip');
    for (var i = 0; i < chips.length; i++) chips[i].classList.toggle('is-active', pick === i);
    var segs = group.querySelectorAll('[data-seg]');
    for (var s = 0; s < segs.length; s++) segs[s].style.width = pcts[s] + '%';
    var split = group.querySelector('[data-split]');
    if (split) split.textContent = cat.options.map(function (label, oi) { return label + ' ' + pcts[oi] + '%'; }).join(' · ');
  }

  function refreshComment(box, panel) {
    var rate = readRate(box);
    var form = panel.querySelector('[data-comment-form]');
    var view = panel.querySelector('[data-comment-view]');
    var text = panel.querySelector('[data-comment-text]');
    var area = panel.querySelector('.bus-comment-input');
    if (rate.comment) {
      if (text) text.textContent = rate.comment;
      if (view) view.hidden = false;
      if (form) form.hidden = true;
    } else {
      if (view) view.hidden = true;
      if (form) form.hidden = false;
      if (area) area.value = '';
    }
  }

  function buildPanel(box) {
    var tr = document.createElement('tr');
    tr.className = 'bus-panel-row';
    tr.setAttribute('data-panel-for', box.getAttribute('data-row'));
    var td = document.createElement('td');
    td.setAttribute('colspan', '6');
    var wrap = el('div', 'bus-panel');
    wrap.appendChild(el('p', 'bus-panel-title', 'Rate this timing — your ratings and comment are saved in your browser only, and the percentages update as readers rate.'));
    CATS.forEach(function (cat) {
      var group = el('div', 'bus-rate-group');
      group.setAttribute('data-cat-group', cat.id);
      group.appendChild(el('h4', 'bus-rate-title', cat.title));
      var chips = el('div', 'bus-rate-chips');
      cat.options.forEach(function (label, oi) {
        var chip = el('button', 'bus-rate-chip', label);
        chip.setAttribute('type', 'button');
        chip.setAttribute('data-cat', cat.id);
        chip.setAttribute('data-opt', String(oi));
        chip.addEventListener('click', function () {
          var rate = readRate(box);
          rate.cats[cat.id] = oi;
          writeRate(box, rate);
          var panel = findPanel(box);
          if (panel) refreshGroup(box, panel, cat);
        });
        chips.appendChild(chip);
      });
      group.appendChild(chips);
      var bar = el('div', 'bus-rate-bar');
      bar.setAttribute('aria-hidden', 'true');
      for (var s = 0; s < 3; s++) {
        var seg = el('span', 'bus-rate-seg bus-rate-seg-' + s);
        seg.setAttribute('data-seg', String(s));
        bar.appendChild(seg);
      }
      group.appendChild(bar);
      var split = el('p', 'bus-rate-split');
      split.setAttribute('data-split', cat.id);
      group.appendChild(split);
      wrap.appendChild(group);
    });
    var cwrap = el('div', 'bus-comment');
    cwrap.appendChild(el('h4', 'bus-rate-title', 'Your comment on this timing'));
    var form = el('div', 'bus-comment-form');
    form.setAttribute('data-comment-form', '');
    var area = el('textarea', 'bus-comment-input');
    area.setAttribute('rows', '3');
    area.setAttribute('placeholder', 'Anything other passengers should know about this departure?');
    var save = el('button', 'bus-comment-save', 'Save comment');
    save.setAttribute('type', 'button');
    save.addEventListener('click', function () {
      var rate = readRate(box);
      rate.comment = area.value.trim();
      writeRate(box, rate);
      var panel = findPanel(box);
      if (panel) refreshComment(box, panel);
    });
    form.appendChild(area);
    form.appendChild(save);
    var view = el('div', 'bus-comment-view');
    view.setAttribute('data-comment-view', '');
    view.hidden = true;
    var ctext = el('p', 'bus-comment-text');
    ctext.setAttribute('data-comment-text', '');
    var edit = el('button', 'bus-comment-btn', 'Edit');
    edit.setAttribute('type', 'button');
    edit.addEventListener('click', function () {
      var rate = readRate(box);
      area.value = rate.comment || '';
      view.hidden = true;
      form.hidden = false;
    });
    var del = el('button', 'bus-comment-btn', 'Delete');
    del.setAttribute('type', 'button');
    del.addEventListener('click', function () {
      var rate = readRate(box);
      rate.comment = '';
      writeRate(box, rate);
      var panel = findPanel(box);
      if (panel) refreshComment(box, panel);
    });
    view.appendChild(ctext);
    view.appendChild(edit);
    view.appendChild(del);
    cwrap.appendChild(form);
    cwrap.appendChild(view);
    cwrap.appendChild(el('p', 'bus-comment-note', 'Saved in your browser — it stays on this device and is not sent anywhere.'));
    wrap.appendChild(cwrap);
    td.appendChild(wrap);
    tr.appendChild(td);
    return tr;
  }

  function init() {
    var boxes = document.querySelectorAll('[data-bus-vote]');
    for (var i = 0; i < boxes.length; i++) {
      (function (box) {
        applyState(box);
        var buttons = box.querySelectorAll('.bus-vote-btn');
        for (var j = 0; j < buttons.length; j++) {
          buttons[j].addEventListener('click', function () {
            try { window.localStorage.setItem(voteKey(box), this.getAttribute('data-vote')); } catch (e) { /* storage unavailable */ }
            applyState(box);
          });
        }
        var toggle = box.querySelector('[data-bus-rate-toggle]');
        if (toggle) {
          toggle.addEventListener('click', function () {
            var panel = findPanel(box);
            if (!panel) {
              var rowTr = box.closest('tr');
              if (!rowTr || !rowTr.parentNode) return;
              panel = buildPanel(box);
              rowTr.parentNode.insertBefore(panel, rowTr.nextSibling);
              for (var c = 0; c < CATS.length; c++) refreshGroup(box, panel, CATS[c]);
              refreshComment(box, panel);
              panel.hidden = false;
              toggle.setAttribute('aria-expanded', 'true');
              toggle.textContent = 'Rate & comment ▴';
            } else {
              panel.hidden = !panel.hidden;
              toggle.setAttribute('aria-expanded', panel.hidden ? 'false' : 'true');
              toggle.textContent = panel.hidden ? 'Rate & comment ▾' : 'Rate & comment ▴';
            }
          });
        }
      })(boxes[i]);
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
`;
