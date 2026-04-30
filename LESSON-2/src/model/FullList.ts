import ListItem from "./ListItem";

interface List {
  list: ListItem[];
  load(): void;
  save(): void;
  clearList(): void;
  addItem(itemObj: ListItem): void;
  removeItem(id: string): void;
}
//We will be creating a single instance as we are having on single list
//Singleton pattern
export default class FullList implements List {
  static instance: FullList = new FullList(); //single instance
  private constructor(private _list: ListItem[] = []) {}

  load(): void {
    const storedList: string | null = localStorage.getItem("myList");
    if (typeof storedList !== "string") return;

    const parsedList: { _id: string; _item: string; _checked: boolean }[] =
      JSON.parse(storedList);

    parsedList.forEach((itemObj) => {
      const newListItem = new ListItem(
        itemObj._id,
        itemObj._item,
        itemObj._checked,
      );
      FullList.instance.addItem(newListItem);
      FullList.instance;

      //1.Accesses the single shared instance of your FullList class.
      //This comes from:
      // Ensures there’s only one list used across the app.
      // .addItem(...)
      // Calls the public method on that instance.
      // newListItem
      // The ListItem object you just created from stored data.
    });
  }

  get list(): ListItem[] {
    return this._list;
  }
  save(): void {
    localStorage.setItem("myList", JSON.stringify(this._list));
  }
  clearList(): void {
    this._list = [];
    this.save();
  }
  addItem(itemObj: ListItem): void {
    this._list = [...this._list, itemObj];
  }
  removeItem(id: string): void {
    this._list = this._list.filter((item) => item.id != id);
    this.save();
  }
}
