//What are we doing here
/* Creating a structured object model for a list item
Enforcing a strict shape using an interface
Using encapsulation (private fields + getters/setters)
Making your code safer and easier to maintain */
export interface Item {
  id: string;
  item: string;
  checked: boolean;
}

// The implements Item ensures TypeScript enforces that the class has id, item, and checked.
export default class ListItem implements Item {
  constructor(
    private _id: string = "",
    private _item: string = "",
    private _checked: boolean = false,
  ) {}
  get id(): string {
    return this._id;
  }
  set id(id: string) {
    this._id = id;
  }
  get item(): string {
    return this._item;
  }
  set item(item: string) {
    this._item = item;
  }
  get checked(): boolean {
    return this._checked;
  }
  set checked(checked: boolean) {
    this._checked = checked;
  }
}
