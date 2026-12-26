type OmitNil = <T extends object>(
  obj: T,
) => {
  [K in keyof T]: T[K] extends null | undefined ? never : T[K]
}

const omitNil = ((obj: object) =>
  Object.fromEntries(
    Object.entries(obj).filter(([, value]) => value != null),
  )) as OmitNil

export default omitNil
