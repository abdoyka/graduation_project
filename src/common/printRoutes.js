export function printRoutes(app) {
  const routes = [];

  app._router?.stack?.forEach((m) => {
    if (m.route) {
      // direct route
      const methods = Object.keys(m.route.methods).join(",").toUpperCase();
      routes.push(`${methods} ${m.route.path}`);
    } else if (m.name === "router" && m.handle?.stack) {
      // router middleware
      m.handle.stack.forEach((h) => {
        if (h.route) {
          const methods = Object.keys(h.route.methods).join(",").toUpperCase();
          routes.push(`${methods} ${h.route.path}`);
        }
      });
    }
  });

  console.log("=== Registered Routes ===");
  routes.forEach((r) => console.log(r));
  console.log("========================");
}
