//Controls the UI render
/* 
| Layer         | Class          |
| ------------- | -------------- |
| Data          | `ListItem`     |
| State Manager | `FullList`     |
| UI Renderer   | `ListTemplate` | 
*/

import FullList from "../model/FullList";

interface DOMList {
  ul: HTMLUListElement;
  clear(): void;
  render(fullList: FullList): void;
}

export default class ListTemplate implements DOMList {
  ul: HTMLUListElement;
  static instance: ListTemplate = new ListTemplate();
  private constructor() {
    this.ul = document.getElementById("listItems") as HTMLUListElement;
  }
  clear(): void {
    this.ul.innerHTML = "";
  }
  render(fullList: FullList): void {
    this.clear();
    fullList.list.forEach((element) => {
      const li = document.createElement("li") as HTMLLIElement;
      li.className = "item";
      const check = document.createElement("input") as HTMLInputElement;
      check.type = "checkbox";
      check.id = element.id; //getter is called
      check.tabIndex = 0;
      check.checked = element.checked; //getter is called
      li.append(check);

      check.addEventListener("change", () => {
        element.checked = !element.checked;
        fullList.save();
      });

      const label = document.createElement("label") as HTMLLabelElement;
      label.htmlFor = element.id; //getter
      label.textContent = element.item; //getter
      li.append(label);

      const button = document.createElement("button") as HTMLButtonElement;
      button.textContent = "X";
      button.className = "button";
      li.append(button);

      button.addEventListener("click", () => {
        fullList.removeItem(element.id);
        this.render(fullList);
      });

      this.ul.append(li);
    });
  }
}
