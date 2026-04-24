const majorAreasData = [
  {
    name: "Indiranagar",
    coords: [12.9784, 77.6408],
    baseColor: "yellow",
    baseLevel: "Moderate Waste",
    trivia: [
      "Indiranagar was formed as a BDA layout in the late 1970s.",
      "The neighbourhood was named after Kannada author M. K. Indira.",
      "Its 100 Feet Road became one of Bengaluru's signature retail and nightlife corridors during the IT boom."
    ]
  },
  {
    name: "Whitefield",
    coords: [12.9698, 77.75],
    baseColor: "orange",
    baseLevel: "High Waste",
    trivia: [
      "Whitefield was established in 1882 as a settlement for Eurasians and Anglo-Indians.",
      "It changed from a quiet settlement into a major suburb during Bengaluru's late-1990s IT boom.",
      "Whitefield became Bengaluru's first tech corridor to gain Namma Metro connectivity."
    ]
  },
  {
    name: "Koramangala",
    coords: [12.9352, 77.6245],
    baseColor: "yellow",
    baseLevel: "Moderate Waste",
    trivia: [
      "Koramangala was planned as a post-independence suburb.",
      "Its position between central Bengaluru and Electronic City accelerated growth during the tech boom.",
      "The neighbourhood is known for tree-lined roads, startups and cafes."
    ]
  },
  {
    name: "Jayanagar",
    coords: [12.925, 77.5938],
    baseColor: "green",
    baseLevel: "Clean",
    trivia: [
      "Jayanagar's foundation was laid in 1948.",
      "It was one of Bengaluru's earliest planned neighbourhoods.",
      "South End Circle and the Ashoka Pillar once marked it as the southern end of the city."
    ]
  },
  {
    name: "Malleshwaram",
    coords: [13.0031, 77.5706],
    baseColor: "green",
    baseLevel: "Clean",
    trivia: [
      "Malleshwaram was developed in the late 19th century after plague-era expansion.",
      "It remains one of the best-known old Bengaluru neighbourhoods.",
      "Sampige Road is one of its signature shopping streets."
    ]
  },
  {
    name: "Basavanagudi",
    coords: [12.9429, 77.5738],
    baseColor: "yellow",
    baseLevel: "Moderate Waste",
    trivia: [
      "Basavanagudi takes its name from the Bull Temple and its giant Nandi statue.",
      "Gandhi Bazaar is one of the area's most famous market streets.",
      "Vidyarthi Bhavan, opened in 1943, helped cement its old-Bengaluru food reputation."
    ]
  },
  {
    name: "Banashankari",
    coords: [12.9181, 77.5553],
    baseColor: "yellow",
    baseLevel: "Moderate Waste",
    trivia: [
      "Banashankari is named after the Banashankari Amma Temple.",
      "The temple was built in 1915 on Kanakapura Road.",
      "The locality stretches across six stages and is one of Bengaluru's biggest residential spreads."
    ]
  },
  {
    name: "Rajajinagar",
    coords: [12.9915, 77.5545],
    baseColor: "orange",
    baseLevel: "High Waste",
    trivia: [
      "Rajajinagar was named after statesman C. Rajagopalachari.",
      "It was planned with separate industrial and housing zones.",
      "The original plan divided roughly 1,000 acres between industry and housing."
    ]
  },
  {
    name: "Hebbal",
    coords: [13.0358, 77.597],
    baseColor: "orange",
    baseLevel: "High Waste",
    trivia: [
      "Hebbal was once known as the northern edge of Bengaluru.",
      "It is now famous for its lake and looping flyover interchange.",
      "The area also grew with airport traffic and nearby office hubs like Manyata."
    ]
  },
  {
    name: "Yelahanka",
    coords: [13.1007, 77.5963],
    baseColor: "green",
    baseLevel: "Clean",
    trivia: [
      "Yelahanka is one of the oldest parts of present-day Bengaluru.",
      "Kempegowda I, founder of Bengaluru's fort town, came from Yelahanka.",
      "It remains known for planned new-town growth, lakes and the Air Force Station."
    ]
  },
  {
    name: "HSR Layout",
    coords: [12.9116, 77.6474],
    baseColor: "green",
    baseLevel: "Clean",
    trivia: [
      "HSR stands for Hosur-Sarjapur Road.",
      "The layout was developed by BDA in 1985.",
      "HSR is known for sector planning and community sustainability efforts like composting initiatives."
    ]
  },
  {
    name: "BTM Layout",
    coords: [12.9166, 77.6101],
    baseColor: "yellow",
    baseLevel: "Moderate Waste",
    trivia: [
      "BTM stands for Byrasandra, Tavarekere and Madiwala.",
      "It lies between Hosur Road and Bannerghatta Road.",
      "BTM Layout became especially known for cafes, boutiques and music venues."
    ]
  },
  {
    name: "JP Nagar",
    coords: [12.9077, 77.5858],
    baseColor: "green",
    baseLevel: "Clean",
    trivia: [
      "JP Nagar is named after Jayaprakash Narayan.",
      "It was developed by BDA in the late 1970s and early 1980s as the city expanded southward.",
      "The area evolved from a quieter residential belt into a major South Bengaluru hub."
    ]
  },
  {
    name: "Bellandur",
    coords: [12.9279, 77.6762],
    baseColor: "red",
    baseLevel: "Critical Waste",
    trivia: [
      "Bellandur Lake is the largest lake in Bengaluru.",
      "The Outer Ring Road made Bellandur a key transit point between east and south Bengaluru.",
      "The area expanded rapidly with the city's IT and real-estate boom."
    ]
  },
  {
    name: "Electronic City",
    coords: [12.8456, 77.6603],
    baseColor: "orange",
    baseLevel: "High Waste",
    trivia: [
      "Electronic City was established in 1978 by KEONICS.",
      "R. K. Baliga envisioned it as a technology hub for Bengaluru.",
      "It now contains hundreds of IT and electronics campuses across multiple phases."
    ]
  },
  {
    name: "Marathahalli",
    coords: [12.9591, 77.6974],
    baseColor: "yellow",
    baseLevel: "Moderate Waste",
    trivia: [
      "Marathahalli grew into a key eastern suburb linked to Whitefield and the Outer Ring Road.",
      "ISRO Headquarters is located near Marathahalli.",
      "Its bridge became one of the most recognized transport landmarks in east Bengaluru."
    ]
  },
  {
    name: "Domlur",
    coords: [12.9611, 77.6387],
    baseColor: "yellow",
    baseLevel: "Moderate Waste",
    trivia: [
      "Domlur contains the Chokkanathaswamy Temple, a 10th-century Chola temple.",
      "The neighbourhood carries both historic and military-era significance.",
      "Embassy Golf Links helped make it a major office district."
    ]
  },
  {
    name: "Ulsoor",
    coords: [12.9849, 77.6246],
    baseColor: "green",
    baseLevel: "Clean",
    trivia: [
      "Ulsoor, or Halasuru, is one of Bengaluru's oldest neighbourhoods.",
      "Halasuru Lake is the only surviving tank built by the Gowda kings in Bengaluru.",
      "The first British military station in the area was established in 1807."
    ]
  },
  {
    name: "Shivajinagar",
    coords: [12.9833, 77.6033],
    baseColor: "orange",
    baseLevel: "High Waste",
    trivia: [
      "Shivajinagar was previously known as Blackpally and Tasker Town.",
      "It sits in Bengaluru's central business district.",
      "The area is especially famous during Ramadan for evening food streets near Russell Market."
    ]
  },
  {
    name: "Vasanth Nagar",
    coords: [12.9912, 77.5929],
    baseColor: "green",
    baseLevel: "Clean",
    trivia: [
      "Vasanth Nagar lies in the city's High Grounds belt.",
      "It is close to Vidhan Soudha, Bangalore Palace and Jawaharlal Nehru Planetarium.",
      "The neighbourhood is known for luxury hotels and a very central location."
    ]
  },
  {
    name: "Sadashivanagar",
    coords: [13.0078, 77.5785],
    baseColor: "green",
    baseLevel: "Clean",
    trivia: [
      "Sadashivanagar grew from the former royal gardens around Bangalore Palace.",
      "It was once widely known as Palace Orchards.",
      "One of Kempegowda's original city towers still stands in the area."
    ]
  },
  {
    name: "MG Road",
    coords: [12.9755, 77.6068],
    baseColor: "yellow",
    baseLevel: "Moderate Waste",
    trivia: [
      "MG Road was known as South Parade before Independence.",
      "It was renamed Mahatma Gandhi Road on 26 February 1948.",
      "It remains one of Bengaluru's busiest retail-and-office corridors."
    ]
  },
  {
    name: "KR Market",
    coords: [12.9639, 77.5739],
    baseColor: "red",
    baseLevel: "Critical Waste",
    trivia: [
      "KR Market, or Krishnarajendra Market, is Bengaluru's largest wholesale market.",
      "It was established in 1928 near Tipu Sultan's Summer Palace.",
      "Its flower section is often described as one of the largest flower markets in Asia."
    ]
  },
  {
    name: "Vijayanagar",
    coords: [12.9719, 77.537],
    baseColor: "yellow",
    baseLevel: "Moderate Waste",
    trivia: [
      "Vijayanagar derives its name from the Vijayanagara Empire.",
      "The neighbourhood sits between Mysore Road and Magadi Road.",
      "The Purple Line serves the area through multiple nearby stations."
    ]
  },
  {
    name: "CV Raman Nagar",
    coords: [12.9854, 77.6639],
    baseColor: "yellow",
    baseLevel: "Moderate Waste",
    trivia: [
      "CV Raman Nagar is named after Nobel laureate C. V. Raman.",
      "Bagmane Tech Park is one of its major business landmarks.",
      "A road in the area was named after A. P. J. Abdul Kalam in 2010."
    ]
  },
  {
    name: "Basaveshwaranagar",
    coords: [12.999, 77.546],
    baseColor: "green",
    baseLevel: "Clean",
    trivia: [
      "Basaveshwaranagar is a largely residential western Bengaluru neighbourhood named after Basavanna.",
      "It developed mainly in the 1970s.",
      "The area is known for Ambedkar Stadium and strong North Karnataka food culture."
    ]
  }
];
