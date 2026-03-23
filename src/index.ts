function getName(fname: string, lname: string) {
  return `${fname} ${lname}`;
}

function normaliseName(name: string) {
  return name.trim().replace(/\s+/g, " ");
}

function capitaliseName(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .map(
      (char) =>
        `${char.charAt(0).toUpperCase()}${char.slice(1).toLowerCase()}`,
    )
    .join(" ");
}

export { getName, normaliseName, capitaliseName };
