interface Developer<T,X=null> {
  name: string;
  salary: number;
  device: {
    brand: string;
    model: string;
    releaserYear: string;
  };
  smartWatch: T; //dynamic value ashbe.
  bike?:X; //dynamic
}

interface BrandlessWatch {
  heartRate: string;
  stopwatch: boolean;
}

interface AppleWatch {
  heartRate: string;
  callSupport: boolean;
  calculator: boolean;
  aiFeature: boolean;
}

const poorDeveloper: Developer<BrandlessWatch,{brand:'yamaha',engine:'200cc'}> = {
  name: "rad",
  salary: 20,
  device: {
    brand: "lenovo",
    model: "A21",
    releaserYear: "2012",
  },
  smartWatch: {
    heartRate: "120",
    stopwatch: false,
  },
};

const richDeveloper: Developer<AppleWatch> = {
  name: "babu",
  salary: 200,
  device: {
    brand: "mac",
    model: "m4",
    releaserYear: "2024",
  },
  smartWatch: {
    heartRate: "100",
    calculator: true,
    callSupport: true,
    aiFeature: true,
  },
  bike:null
};
