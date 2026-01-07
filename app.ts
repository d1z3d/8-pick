const user = {
  name: "Vasiliy",
  age: 8,
  skills: ["typescript", "javascript"],
};

const res = pickObjectKeys(user, ["age", "skills"]);
console.log(res);

function pickObjectKeys<T extends object, U extends Array<keyof T>>(
  obj: T,
  fields: U
): Pick<T, keyof T> {
  let result: Partial<T> = {};
  for (const key of fields) {
    if (key in obj) {
      result[key] = obj[key];
    }
  }

  return result as Pick<T, keyof T>;
}
