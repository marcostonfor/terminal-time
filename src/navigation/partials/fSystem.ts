export class Fsystem {
  protected item: Deno.DirEntry | string;
  constructor(opts?: { _item: Deno.DirEntry | string }) {
    this.item = opts!._item;
  }

  public async linkMenu() {
    for await (const entry of Deno.readDir("../../../Public/js/json")) {
      this.item = entry.name;
      return this.item, entry.isFile ? "archivo" : "carpeta";
    }
  }
}
