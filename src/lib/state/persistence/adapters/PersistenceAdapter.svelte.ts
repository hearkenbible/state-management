export abstract class PersistenceAdapter<T> {
  constructor(
    public readonly type: string,
    protected readonly key: string,
  ) {}

  // An abstract method has no implementation and must be defined in derived classes
  abstract load(): T;
  abstract save(state: T): void;
  abstract clear(): void;

  // A concrete method with an implementation that can be used by subclasses
  describe(): void {
    console.log(`This is a ${this.type} adapter for managing ${this.key} state`);
  }
}
