
'use client';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Menu, Leaf, ChevronDown } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu"
import { useUser } from '@/context/user-context';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { useState } from 'react';
import { AuthDialog } from './auth-dialog';

const navLinks = [
  { href: '/jobs', label: 'Emplois' },
  { href: '/training', label: 'Formations' },
  { href: '/micro-finance', label: 'Micro-finance' },
  {
    label: 'Outils IA',
    isDropdown: true,
    subLinks: [
      { href: '/tools/resume-feedback', label: 'Analyse de CV' },
      { href: '/tools/recommendations', label: 'Recommandations' },
    ],
  },
  { href: '/about', label: 'À propos' },
];

export function Header() {
  const pathname = usePathname();
  const { user, logout } = useUser();
  const [authDialogOpen, setAuthDialogOpen] = useState(false);
  const [isSheetOpen, setIsSheetOpen] = useState(false);


  const renderNavLinks = () => (
    navLinks.map((link) => (
      link.isDropdown ? (
        <DropdownMenu key={link.label}>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className={cn(
                'flex items-center gap-1 text-sm font-medium',
                link.subLinks?.some(sub => pathname.startsWith(sub.href)) ? 'text-foreground' : 'text-muted-foreground',
                'hover:text-foreground'
            )}>
              {link.label}
              <ChevronDown className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            {link.subLinks?.map(subLink => (
              <DropdownMenuItem key={subLink.href} asChild>
                <Link href={subLink.href}>{subLink.label}</Link>
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      ) : (
        <Link key={link.href} href={link.href!} passHref>
          <Button
            variant="ghost"
            className={cn(
              'text-sm font-medium',
              pathname === link.href ? 'text-foreground' : 'text-muted-foreground',
              'hover:text-foreground'
            )}
          >
            {link.label}
          </Button>
        </Link>
      )
    ))
  );
  
  const mobileNavLinks = navLinks.flatMap(link => 
    link.isDropdown && link.subLinks ? link.subLinks : { href: link.href!, label: link.label }
  );

  const closeSheet = () => setIsSheetOpen(false);

  return (
    <>
    <header className="sticky top-0 z-50 w-full border-b bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
        <Link href="/" className="flex items-center gap-2">
          <Leaf className="h-8 w-8 text-primary" />
          <span className="font-headline text-xl font-bold text-primary">AIDEEMPLOI Connect</span>
        </Link>
        <nav className="hidden items-center gap-1 md:flex">
          {renderNavLinks()}
        </nav>
        <div className="hidden items-center gap-2 md:flex">
          {user ? (
             <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="flex items-center gap-2">
                     <Avatar className="h-8 w-8">
                        <AvatarImage src={user.avatar} alt={user.firstname} />
                        <AvatarFallback>{user.firstname.charAt(0)}{user.lastname.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <span>{user.firstname} {user.lastname}</span>
                    <ChevronDown className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem asChild>
                    <Link href="/account">Mon Profil</Link>
                  </DropdownMenuItem>
                   <DropdownMenuItem asChild>
                    <Link href="/admin">Admin</Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={logout}>
                    Se déconnecter
                  </DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <>
              <Button variant="outline" onClick={() => setAuthDialogOpen(true)}>Se Connecter</Button>
              <Button onClick={() => setAuthDialogOpen(true)}>S'inscrire</Button>
            </>
          )}
        </div>
        <div className="md:hidden">
          <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Ouvrir le menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right">
              <SheetTitle className="sr-only">Menu</SheetTitle>
              <nav className="grid gap-4 p-4">
                {mobileNavLinks.map(link => (
                    <Link key={link.href} href={link.href} onClick={closeSheet} className={cn(
                      'flex w-full items-center py-2 text-lg font-semibold',
                      pathname === link.href ? 'text-primary' : 'text-muted-foreground'
                    )}>
                        {link.label}
                    </Link>
                ))}
                <div className="mt-4 flex flex-col gap-2">
                    {user ? (
                      <>
                        <Button variant="outline" asChild onClick={closeSheet}><Link href="/account" className="w-full">Mon Profil</Link></Button>
                        <Button variant="outline" asChild onClick={closeSheet}><Link href="/admin" className="w-full">Admin</Link></Button>
                        <Button onClick={() => { logout(); closeSheet(); }} className="w-full">Se déconnecter</Button>
                      </>
                    ) : (
                      <>
                        <Button variant="outline" onClick={() => { setAuthDialogOpen(true); closeSheet(); }} className="w-full">Se Connecter</Button>
                        <Button onClick={() => { setAuthDialogOpen(true); closeSheet(); }} className="w-full">S'inscrire</Button>
                      </>
                    )}
                </div>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
    <AuthDialog open={authDialogOpen} onOpenChange={setAuthDialogOpen} />
    </>
  );
}
