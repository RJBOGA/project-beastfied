import { queryOptions } from "@tanstack/react-query";
import { getMenu, getStaffMenu } from "./menu.functions";

export const menuQuery = queryOptions({ queryKey: ["menu"], queryFn: () => getMenu(), staleTime: 30000 });
export const staffMenuQuery = queryOptions({ queryKey: ["staff-menu"], queryFn: () => getStaffMenu(), staleTime: 0 });