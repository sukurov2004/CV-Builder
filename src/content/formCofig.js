  //  FORM CONFIG
 export const sections = [
    {
      title: "Şəxsi Məlumat",
      fields: [
        { name: "name", label: "Ad Soyad", placeholder: "Əli Məmmədov" },
        { name: "jobTitle", label: "Vəzifə / Peşə" },
      ],
    },
    {
      grid: true,
      fields: [
        { name: "email", label: "Email" },
        { name: "phone", label: "Telefon" },
      ],
    },
    {
      grid: true,
      fields: [
        { name: "city", label: "Şəhər" },
        { name: "website", label: "Sayt / LinkedIn" },
      ],
    },
    {
      title: "Haqqımda",
      fields: [
        {
          name: "summary",
          as: "textarea",
          placeholder: "Özünüzdən qısaca bəhs edin",
        },
      ],
    },
    {
      title: "İş Təcrübəsi — 1",
      fields: [
        { name: "exp1role", label: "Vəzifə" },
        { name: "exp1company", label: "Şirkət" },
        { name: "exp1period", label: "Tarix" },
        { name: "exp1desc", as: "textarea" },
      ],
    },
    {
      title: "İş Təcrübəsi — 2",
      fields: [
        { name: "exp2role", label: "Vəzifə" },
        { name: "exp2company", label: "Şirkət" },
        { name: "exp2period", label: "Tarix" },
        { name: "exp2desc", as: "textarea" },
      ],
    },
    {
      title: "Təhsil",
      fields: [
        { name: "eduDegree", label: "İxtisas / Dərəcə" },
        { name: "eduSchool", label: "Universitet" },
        { name: "eduYear", label: "İllər" },
      ],
    },
    {
      title: "Bacarıqlar",
      fields: [{ name: "skills", label: "Vergüllə ayırın" }],
    },
    {
      title: "Dillər",
      fields: [
        {
          name: "langs",
          label: "Ad – Səviyyə",
          hint: "Məs: Azərbaycan – Ana dili, İngilis – B2",
        },
      ],
    },
  ];
