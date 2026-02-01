
'use client';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Menu, ChevronDown, User, Shield } from 'lucide-react';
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
import { Separator } from '../ui/separator';
import Image from 'next/image';
import placeholderImages from '@/lib/placeholder-images.json';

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

  const closeSheet = () => setIsSheetOpen(false);

  return (
    <>
    <header className="sticky top-0 z-50 w-full border-b bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
        <Link href="/" className="flex items-center gap-2">
          <Image src={placeholderImages.logo.src} alt="AIDEEMPLOI Connect Logo" width={placeholderImages.logo.width} height={placeholderImages.logo.height} />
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
                        <AvatarImage src={user.avatar} alt={`${user.firstname} ${user.lastname}`} />
                        <AvatarFallback>{user.firstname.charAt(0)}{user.lastname.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <span>{user.firstname} {user.lastname}</span>
                    <ChevronDown className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuItem asChild>
                    <Link href="/account" className="flex items-center gap-2">
                      <User /> Mon Profil
                    </Link>
                  </DropdownMenuItem>
                   {user.role === 'admin' && (
                    <DropdownMenuItem asChild>
                        <Link href="/admin" className="flex items-center gap-2">
                        <Shield /> Espace Admin
                        </Link>
                    </DropdownMenuItem>
                    )}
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
            <SheetContent side="right" className="p-0">
              <SheetHeader className='p-4 border-b'>
                  <SheetTitle>
                    <Link href="/" onClick={closeSheet} className="flex items-center gap-2">
                        <Image src={placeholderImages.logo.src} alt="AIDEEMPLOI Connect Logo" width={placeholderImages.logo.width} height={placeholderImages.logo.height} />
                        <span className="font-headline text-xl font-bold text-primary">AIDEEMPLOI Connect</span>
                    </Link>
                  </SheetTitle>
              </SheetHeader>
              <div className="flex flex-col h-full">
                {user && (
                    <div className="p-4 border-b">
                        <Link href="/account" onClick={closeSheet} className="flex items-center gap-3">
                            <Avatar className="h-10 w-10">
                                <AvatarImage src={user.avatar} alt={`${user.firstname} ${user.lastname}`} />
                                <AvatarFallback>{user.firstname.charAt(0)}{user.lastname.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <div>
                                <p className="font-semibold">{user.firstname} {user.lastname}</p>
                                <p className="text-sm text-muted-foreground">Voir le profil</p>
                            </div>
                        </Link>
                    </div>
                )}
                <nav className="p-4 flex-grow">
                  <div className='grid gap-1'>
                    {navLinks.filter(l => !l.isDropdown).map(link => (
                        <Link key={link.href} href={link.href} onClick={closeSheet} className={cn(
                          'flex w-full items-center py-2 text-base font-medium rounded-md px-3',
                          pathname === link.href ? 'text-primary bg-primary/10' : 'text-muted-foreground hover:bg-muted/50 hover:text-foreground'
                        )}>
                            {link.label}
                        </Link>
                    ))}
                  </div>

                  <Separator className='my-4'/>

                  <div>
                     <p className='px-3 text-sm font-semibold text-muted-foreground mb-2'>Outils IA</p>
                     <div className='grid gap-1'>
                      {navLinks.find(l => l.isDropdown)?.subLinks?.map(link => (
                          <Link key={link.href} href={link.href} onClick={closeSheet} className={cn(
                            'flex w-full items-center py-2 text-base font-medium rounded-md px-3',
                            pathname === link.href ? 'text-primary bg-primary/10' : 'text-muted-foreground hover:bg-muted/50 hover:text-foreground'
                          )}>
                              {link.label}
                          </Link>
                      ))}
                    </div>
                  </div>

                  {user && (
                    <>
                      <Separator className="my-4" />
                       <p className='px-3 text-sm font-semibold text-muted-foreground mb-2'>Mon Espace</p>
                       <div className='grid gap-1'>
                          <Link href="/account" onClick={closeSheet} className={cn(
                            'flex w-full items-center py-2 text-base font-medium rounded-md px-3',
                            pathname === '/account' ? 'text-primary bg-primary/10' : 'text-muted-foreground hover:bg-muted/50 hover:text-foreground'
                          )}>
                              Mon Profil
                          </Link>
                           {user.role === 'admin' && (
                            <Link href="/admin" onClick={closeSheet} className={cn(
                                'flex w-full items-center py-2 text-base font-medium rounded-md px-3',
                                pathname === '/admin' ? 'text-primary bg-primary/10' : 'text-muted-foreground hover:bg-muted/50 hover:text-foreground'
                            )}>
                                Espace Admin
                            </Link>
                          )}
                      </div>
                    </>
                  )}
                </nav>
                <div className="p-4 border-t mt-auto">
                    {user ? (
                        <Button onClick={() => { logout(); closeSheet(); }} className="w-full">Se déconnecter</Button>
                    ) : (
                      <div className="grid grid-cols-2 gap-2">
                        <Button variant="outline" onClick={() => { setAuthDialogOpen(true); closeSheet(); }} className="w-full">Se Connecter</Button>
                        <Button onClick={() => { setAuthDialogOpen(true); closeSheet(); }} className="w-full">S'inscrire</Button>
                      </div>
                    )}
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
    <AuthDialog open={authDialogOpen} onOpenChange={setAuthDialogOpen} />
    </>
  );
}
