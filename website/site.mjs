// One entry per site. Every statement comes from the named repository's source on 2026-12-30.
const gh = (r) => `https://github.com/The-Running-Dev/SubZeroDev.${r}`;

export const site = { name: "edge", title: "Edge", projects: "Edge", group: "Developer Tools",
  card: "A small tunnel for hosts that have no stack of their own.",
  headline: "A Tunnel for the Leftovers",
  intro: "Deployment files for one Cloudflare Tunnel connector, for services on a server that have no stack of their own.",
  picture: (h) => h.flow(["Visitor", "Cloudflare Access", "Tunnel connector", "Private network", "Service"], "Nothing is published on the host"),
  overview: (h) => h.part("What the Source Shows", ["One connector container, read-only, with all capabilities dropped.", "It joins only the network of the service it serves.", "Deployed with OpenTofu as a Git stack."]),
  docs: (h) => h.head("How It Is Deployed") + h.steps(["Create the tunnel and stack first, while the old route still works.", "Check the connector is running and connected.", "Apply the rest, which repoints the DNS record.", "A second plan shows no changes."]) + h.p("The settings and host names belong to one server and are left off this page.") };
