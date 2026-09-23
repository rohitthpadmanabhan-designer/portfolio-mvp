import type { StructureResolver } from "sanity/structure"

export const structure: StructureResolver = (S) =>
  S.list()
    .title("Work")
    .items([
      S.listItem()
        .title("Featured")
        .child(
          S.documentTypeList("workProject")
            .title("Featured")
            .filter('_type == "workProject" && collection == "featured"')
            .defaultOrdering([{ field: "order", direction: "asc" }]),
        ),
      S.listItem()
        .title("Others")
        .child(
          S.documentTypeList("workProject")
            .title("Others")
            .filter('_type == "workProject" && collection == "others"')
            .defaultOrdering([{ field: "order", direction: "asc" }]),
        ),
      S.listItem()
        .title("Internet things")
        .child(
          S.documentTypeList("workProject")
            .title("Internet things")
            .filter('_type == "workProject" && collection == "internetThings"')
            .defaultOrdering([{ field: "order", direction: "asc" }]),
        ),
      S.divider(),
      S.documentTypeListItem("workProject").title("All work"),
    ])
