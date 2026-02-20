import { createMemoryHistory, createRouter, createWebHistory } from "vue-router";

import routes from "./routes";

export const router = createRouter({
	history: createWebHistory(),
	routes,
	// routes: routes
    // since same name, we can use shorthand
    scrollBehavior() {
        return { top: 0 , behavior: 'smooth'}
        
    }
});
