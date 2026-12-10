import { PageLayout, SharedLayout } from "./quartz/cfg"
import * as Component from "./quartz/components"
export const sharedPageComponents: SharedLayout = {
  head: Component.Head(),
  header: [Component.PageTitle(), Component.Search(), Component.Darkmode()],
  afterBody: [],
  footer: Component.Footer({links: {}}),
}
export const defaultContentPageLayout: PageLayout = {
  beforeBody: [Component.ArticleTitle()], left: [], right: [],
}
export const defaultListPageLayout: PageLayout = {
  beforeBody: [Component.ArticleTitle()], left: [], right: [],
}
