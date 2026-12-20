import type { StructureResolver } from "sanity/structure";

const SINGLETONS = new Set(["siteSettings", "homePage"]);

export const deskStructure: StructureResolver = (S) =>
  S.list()
    .title("WonderSprout Studio CMS")
    .items([
      S.listItem()
        .title("Site Settings & Contacts")
        .id("siteSettings")
        .child(
          S.document().schemaType("siteSettings").documentId("siteSettings")
        ),
      S.listItem()
        .title("Home Page")
        .id("homePage")
        .child(S.document().schemaType("homePage").documentId("homePage")),
      S.divider(),
      ...S.documentTypeListItems().filter(
        (item) => !SINGLETONS.has(item.getId() || "")
      ),
    ]);
