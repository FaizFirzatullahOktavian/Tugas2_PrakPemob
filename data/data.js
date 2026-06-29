export const courses = [
  {
    id: "1",
    code: "IF301",
    name: "Pemrograman Mobile",
    sks: 3,
    lecturer: "Dr. Andi Saputra"
  },
  {
    id: "2",
    code: "IF302",
    name: "Machine Learning",
    sks: 3,
    lecturer: "Dr. Budi Hartono"
  },
  {
    id: "3",
    code: "IF303",
    name: "Cloud Computing",
    sks: 3,
    lecturer: "Dr. Siti Rahma"
  },
  {
    id: "4",
    code: "IF304",
    name: "Big Data",
    sks: 3,
    lecturer: "Dr. Ahmad Yusuf"
  }
];

export const meetings = [
  {
    id:"1",
    course:"Pemrograman Mobile",
    meeting:1,
    topic:"Pengenalan React Native",
    date:"1 September 2026"
  },
  {
    id:"2",
    course:"Pemrograman Mobile",
    meeting:2,
    topic:"Komponen Dasar",
    date:"8 September 2026"
  },
  {
    id:"3",
    course:"Machine Learning",
    meeting:1,
    topic:"Artificial Neural Network",
    date:"2 September 2026"
  },
  {
    id:"4",
    course:"Machine Learning",
    meeting:2,
    topic:"Convolutional Neural Network",
    date:"9 September 2026"
  },
  {
    id:"5",
    course:"Cloud Computing",
    meeting:1,
    topic:"Cloud Introduction",
    date:"3 September 2026"
  },
  {
    id:"6",
    course:"Cloud Computing",
    meeting:2,
    topic:"AWS Services",
    date:"10 September 2026"
  },
  {
    id:"7",
    course:"Big Data",
    meeting:1,
    topic:"Hadoop Ecosystem",
    date:"4 September 2026"
  },
  {
    id:"8",
    course:"Big Data",
    meeting:2,
    topic:"Apache Spark",
    date:"11 September 2026"
  },
  {
    id:"9",
    course:"Big Data",
    meeting:3,
    topic:"PySpark",
    date:"18 September 2026"
  },
  {
    id:"10",
    course:"Machine Learning",
    meeting:3,
    topic:"Model Evaluation",
    date:"16 September 2026"
  }
];

export const schedules = [
  {
    title:"Senin",
    data:[
      {
        course:"Pemrograman Mobile",
        room:"Lab 1",
        time:"08.00 - 10.30"
      },
      {
        course:"Machine Learning",
        room:"Ruang A201",
        time:"13.00 - 15.30"
      }
    ]
  },
  {
    title:"Selasa",
    data:[
      {
        course:"Cloud Computing",
        room:"Lab Cloud",
        time:"08.00 - 10.30"
      }
    ]
  },
  {
    title:"Rabu",
    data:[
      {
        course:"Big Data",
        room:"Lab Big Data",
        time:"10.00 - 12.30"
      }
    ]
  }
];