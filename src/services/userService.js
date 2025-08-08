export const getUsers = async() => {
   return [
      {
      username: "Foo Bar1",
      createDate: "2020-10-01",
      passwordChangedDate: "2021-10-01",
      lastAccessDate: "2025-01-04",
      mfaEnabled: true,
    },
    {
      username: "Foo1 Bar1",
      createDate: "2019-09-20",
      passwordChangedDate: "2019-09-22",
      lastAccessDate: "2025-02-08",
      mfaEnabled: false,
    },
    {
      username: "Foo2 Bar2",
      createDate: "2022-02-03",
      passwordChangedDate: "2022-02-03",
      lastAccessDate: "2025-02-12",
      mfaEnabled: false,
    },
    {
      username: "Foo3 Bar3",
      createDate: "2023-03-07",
      passwordChangedDate: "2023-03-10",
      lastAccessDate: "2023-01-03",
      mfaEnabled: true,
    },
    {
      username: "Foo4 Bar4",
      createDate: "2018-04-08",
      passwordChangedDate: "2020-04-12",
      lastAccessDate: "2023-01-02",
      mfaEnabled: false,
    },
   ];
}