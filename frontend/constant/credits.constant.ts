// Tim di balik GeoAI Peduli. Gelar dipisah dari nama agar nama bisa ditonjolkan;
// prefix + name + ", " + suffix menghasilkan penulisan lengkap seperti aslinya.
export type CreditPerson = {
  prefix?: string;
  name: string;
  suffix?: string;
};

export const credits: CreditPerson[] = [
  { prefix: "Ir.", name: "Ruli Andaru", suffix: "S.T, M.Eng, Ph.D, IPU" },
  {
    prefix: "Prof. Ir.",
    name: "Trias Aditya K.M.",
    suffix: "S.T., M.Sc., Ph.D., IPU., ASEAN Eng.",
  },
  {
    prefix: "Dr.Eng. Ir.",
    name: "Purnama Budi Santosa",
    suffix: "ST., M.App.Sc., IPU.",
  },
  { prefix: "Dr. Ir.", name: "Bambang Kun Cahyono", suffix: "S.T., M.Sc., IPU." },
  { prefix: "Dr.", name: "Yulaikhah", suffix: "S.T., MT." },
  { name: "Calvin Wijaya", suffix: "S.T., M.Eng." },
  { name: "Dhias Muhammad Naufal", suffix: "S.T." },
  { name: "Muhammad Zulfi", suffix: "S.T., M.Eng" },
  { name: "Raffi Satya Nugraha", suffix: "S.T., M.Eng" },
  { name: "Muhammad Ramadhani", suffix: "S.T" },
];
