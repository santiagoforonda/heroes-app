import { cn } from "@/lib/utils";
import { NavigationMenu, NavigationMenuItem, NavigationMenuLink, NavigationMenuList } from "../ui/navigation-menu"
import { Link, useLocation } from "react-router"

export const CustomMenu = () => {

    const {pathname} = useLocation();

    const isActive = (path:string):boolean=>{
        return pathname === path;
    }
    return (
        <NavigationMenu className="py-5">
            <NavigationMenuList>
                <NavigationMenuItem>
                    <NavigationMenuLink asChild className={ cn(isActive("/") && "bg-slate-200 rounded-md","p-2 rounded-md") }>
                        <Link to="/">Inicio</Link>
                    </NavigationMenuLink>
                </NavigationMenuItem>

                <NavigationMenuItem>
                    <NavigationMenuLink asChild className={ cn(isActive("/search") && "bg-slate-200 rounded-md","p-2 rounded-md") }>
                        <Link to="/search">Buscar superheroes</Link>
                    </NavigationMenuLink>
                </NavigationMenuItem>
            </NavigationMenuList>
        </NavigationMenu>



    )
}
