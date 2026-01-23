import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuList,
} from '@/components/ui/navigation-menu'
import { cn } from '@/lib/utils'
import { NavLink } from 'react-router'


export function Navbar() {
    return (
        <nav className="w-full border-b bg-background">
            <div className="mx-auto flex h-16 max-w-7xl items-center px-6">
        
                <div className="flex items-center gap-2">
                    <img
                        src="./vite.svg"
                        alt="Melp logo"
                        className="h-8 w-8"
                    />
                    <span className="text-xl font-bold tracking-tight">
                        Melp
                    </span>
                </div>

                <div className="flex flex-1 justify-center">
                    <NavigationMenu>
                        <NavigationMenuList className="gap-6">

                            <NavigationMenuItem>
                                <NavLink
                                    to="/"
                                    className={({ isActive }) =>
                                        cn(
                                            'text-sm font-medium transition-colors hover:text-primary',
                                            isActive && 'text-primary'
                                        )
                                    }
                                >
                                    The Best
                                </NavLink>
                            </NavigationMenuItem>

                            <NavigationMenuItem>
                                <NavLink
                                    to="/recommendations"
                                    className={({ isActive }) =>
                                        cn(
                                            'text-sm font-medium transition-colors hover:text-primary',
                                            isActive && 'text-primary'
                                        )
                                    }
                                >
                                    Recommendations
                                </NavLink>
                            </NavigationMenuItem>

                        </NavigationMenuList>
                    </NavigationMenu>
                </div>
            </div>
        </nav>
    )
}