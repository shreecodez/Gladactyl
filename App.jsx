import React, { useState } from 'react'
import { Home, User, Server, Store, LifeBuoy, LogOut, Settings, Search } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

// Gladactyl - single-file React dashboard (tailwindcss required)
// Default export is the main component so you can drop this into src/App.jsx

export default function Gladactyl() {
  const [route, setRoute] = useState('dashboard')
  const [query, setQuery] = useState('')

  const Accent = 'bg-gradient-to-br from-[#8a5de8]/80 via-[#a56df0]/60 to-[#6ec8ff]/40'

  return (
    <div className="min-h-screen bg-[#0f1117] text-slate-100 font-sans antialiased">
      <div className="max-w-[1400px] mx-auto p-6">
        <div className="grid grid-cols-12 gap-6">
          {/* SIDEBAR */}
          <aside className="col-span-12 lg:col-span-3 xl:col-span-2">
            <div className={`rounded-2xl p-4 ${Accent} bg-opacity-10 backdrop-blur-md border border-white/6 shadow-lg`}> 
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center text-xl font-semibold bg-white/6">G</div>
                <div>
                  <h1 className="font-bold text-lg">Gladactyl</h1>
                  <p className="text-xs text-white/70">Control & monitor</p>
                </div>
              </div>

              <nav className="space-y-1">
                <NavItem icon={Home} label="Dashboard" active={route==='dashboard'} onClick={()=>setRoute('dashboard')} />
                <NavItem icon={User} label="My Account" active={route==='account'} onClick={()=>setRoute('account')} />
                <NavItem icon={Server} label="Servers" badge={3} active={route==='servers'} onClick={()=>setRoute('servers')} />
                <NavItem icon={Store} label="Store" active={route==='store'} onClick={()=>setRoute('store')} />
                <NavItem icon={LifeBuoy} label="Support" active={route==='support'} onClick={()=>setRoute('support')} />
              </nav>

              <div className="mt-6 pt-4 border-t border-white/6">
                <button className="w-full flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-white/4 transition" onClick={()=>setRoute('settings')}>
                  <Settings size={16} /> <span className="text-sm">Settings</span>
                </button>
                <button className="w-full mt-3 flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-white/4 transition text-rose-400">
                  <LogOut size={16} /> <span className="text-sm">Sign out</span>
                </button>
              </div>
            </div>

            <div className="mt-4 text-[12px] text-white/60">
              <p className="mb-1">Made with ❤️ by ShreeCloud</p>
              <p className="text-xs">Accent: Electric purple</p>
            </div>
          </aside>

          {/* MAIN */}
          <main className="col-span-12 lg:col-span-9 xl:col-span-10">
            <header className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="rounded-lg p-2 bg-white/3">
                  <Search size={18} />
                </div>
                <div>
                  <h2 className="text-2xl font-semibold">{titleFor(route)}</h2>
                  <p className="text-sm text-white/60">Welcome back — here's a snapshot of your servers and account.</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="relative">
                  <input value={query} onChange={(e)=>setQuery(e.target.value)} placeholder="Search..." className="bg-white/3 placeholder-white/60 rounded-lg px-3 py-2 text-sm outline-none w-56" />
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-white/6 flex items-center justify-center">JD</div>
                </div>
              </div>
            </header>

            <div className="space-y-6">
              <AnimatePresence exitBeforeEnter>
                {route === 'dashboard' && (
                  <motion.section key="dash" initial={{opacity:0, y:8}} animate={{opacity:1, y:0}} exit={{opacity:0, y:-8}} className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <Card title="Active Servers" value="3" subtitle="Online / Total">
                      <div className="flex flex-col gap-2">
                        <div className="text-sm text-white/70">Total players: <span className="font-medium">27</span></div>
                        <div className="text-sm text-white/70">Uptime: <span className="font-medium">99.7%</span></div>
                      </div>
                    </Card>

                    <Card title="Credits" value="$12.50" subtitle="Store balance">
                      <div className="text-sm text-white/70">Next recurring package: None</div>
                    </Card>

                    <Card title="Support" value="Discord" subtitle="Quick links">
                      <div className="flex flex-col gap-2">
                        <a className="text-sm underline" href="#">Join Discord</a>
                        <a className="text-sm underline" href="#">Open Ticket</a>
                      </div>
                    </Card>

                    <div className="md:col-span-2">
                      <div className="rounded-2xl p-4 bg-white/3 border border-white/6">
                        <h3 className="font-semibold mb-3">Recent servers</h3>
                        <div className="space-y-3">
                          <ServerRow name="Survival-1" status="online" players={12} cpu={24} ram={3072} onClick={()=>setRoute('servers')} />
                          <ServerRow name="Minigames" status="offline" players={0} cpu={0} ram={512} onClick={()=>setRoute('servers')} />
                        </div>
                      </div>
                    </div>

                    <div className="md:col-span-1">
                      <div className="rounded-2xl p-4 bg-white/3 border border-white/6">
                        <h3 className="font-semibold mb-3">Quick Actions</h3>
                        <div className="flex flex-col gap-3">
                          <button className="px-3 py-2 rounded-lg bg-white/6 hover:bg-white/8">Create Server</button>
                          <button className="px-3 py-2 rounded-lg bg-white/6 hover:bg-white/8">Buy Credits</button>
                        </div>
                      </div>
                    </div>
                  </motion.section>
                )}

                {route === 'account' && (
                  <motion.section key="acct" initial={{opacity:0, y:8}} animate={{opacity:1, y:0}} exit={{opacity:0, y:-8}}>
                    <div className="rounded-2xl p-6 bg-white/3 border border-white/6">
                      <h3 className="font-semibold">My Account</h3>
                      <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="p-4 rounded-lg bg-white/6">
                          <p className="text-sm text-white/70">Username</p>
                          <p className="font-medium">gamer123</p>
                        </div>
                        <div className="p-4 rounded-lg bg-white/6">
                          <p className="text-sm text-white/70">Email</p>
                          <p className="font-medium">gamer@example.com</p>
                        </div>
                      </div>

                      <div className="mt-4">
                        <h4 className="font-medium">API Keys</h4>
                        <p className="text-sm text-white/70">Create client or application keys here to integrate with Pterodactyl.</p>
                        <div className="mt-3 flex gap-2">
                          <button className="px-3 py-2 rounded-lg bg-white/6">Create Key</button>
                          <button className="px-3 py-2 rounded-lg bg-white/6">Revoke</button>
                        </div>
                      </div>
                    </div>
                  </motion.section>
                )}

                {route === 'servers' && (
                  <motion.section key="servers" initial={{opacity:0, y:8}} animate={{opacity:1, y:0}} exit={{opacity:0, y:-8}}>
                    <div className="rounded-2xl p-4 bg-white/3 border border-white/6">
                      <div className="flex items-center justify-between">
                        <h3 className="font-semibold">Servers</h3>
                        <button className="px-3 py-2 rounded-lg bg-white/6" onClick={() => alert('Connect to Pterodactyl API here')}>Sync</button>
                      </div>

                      <div className="mt-4 space-y-3">
                        <ServerCard name="Survival-1" status="online" players={12} cpu={24} ram={3072} />
                        <ServerCard name="Minigames" status="offline" players={0} cpu={0} ram={512} />
                        <ServerCard name="Skyblock" status="online" players={15} cpu={36} ram={4096} />
                      </div>
                    </div>
                  </motion.section>
                )}

                {route === 'store' && (
                  <motion.section key="store" initial={{opacity:0, y:8}} animate={{opacity:1, y:0}} exit={{opacity:0, y:-8}}>
                    <div className="rounded-2xl p-4 bg-white/3 border border-white/6">
                      <h3 className="font-semibold">Store</h3>
                      <p className="text-sm text-white/70 mt-2">Simple product placeholders — integrate your payment processor later.</p>

                      <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="p-4 rounded-lg bg-white/6">
                          <h4 className="font-medium">10 Credits</h4>
                          <p className="text-sm text-white/70">$5.00</p>
                          <button className="mt-3 px-3 py-2 rounded-lg bg-white/5">Buy</button>
                        </div>

                        <div className="p-4 rounded-lg bg-white/6">
                          <h4 className="font-medium">50 Credits</h4>
                          <p className="text-sm text-white/70">$20.00</p>
                          <button className="mt-3 px-3 py-2 rounded-lg bg-white/5">Buy</button>
                        </div>

                        <div className="p-4 rounded-lg bg-white/6">
                          <h4 className="font-medium">Pro Plan</h4>
                          <p className="text-sm text-white/70">$9.99 / month</p>
                          <button className="mt-3 px-3 py-2 rounded-lg bg-white/5">Subscribe</button>
                        </div>
                      </div>
                    </div>
                  </motion.section>
                )}

                {route === 'support' && (
                  <motion.section key="support" initial={{opacity:0, y:8}} animate={{opacity:1, y:0}} exit={{opacity:0, y:-8}}>
                    <div className="rounded-2xl p-4 bg-white/3 border border-white/6">
                      <h3 className="font-semibold">Support</h3>
                      <p className="text-sm text-white/70 mt-2">Helpful links & contact channels.</p>

                      <ul className="mt-4 space-y-2">
                        <li><a href="#" className="underline">Discord</a></li>
                        <li><a href="#" className="underline">Submit a ticket</a></li>
                        <li><a href="#" className="underline">Docs</a></li>
                      </ul>
                    </div>
                  </motion.section>
                )}

                {route === 'settings' && (
                  <motion.section key="settings" initial={{opacity:0, y:8}} animate={{opacity:1, y:0}} exit={{opacity:0, y:-8}}>
                    <div className="rounded-2xl p-4 bg-white/3 border border-white/6">
                      <h3 className="font-semibold">Settings</h3>
                      <p className="mt-2 text-sm text-white/70">Theme, notifications and integrations.</p>
                    </div>
                  </motion.section>
                )}
              </AnimatePresence>
            </div>
          </main>
        </div>
      </div>
    </div>
  )
}


// ----------------- Helper components -----------------

function NavItem({ icon: Icon, label, active, badge, onClick }){
  return (
    <button onClick={onClick} className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition ${active ? 'bg-white/6' : 'hover:bg-white/4'}`}>
      <Icon size={16} />
      <span className="text-sm grow text-left">{label}</span>
      {badge ? <span className="text-xs bg-white/6 px-2 py-1 rounded">{badge}</span> : null}
    </button>
  )
}

function Card({title, value, subtitle, children}){
  return (
    <div className="rounded-2xl p-4 bg-white/3 border border-white/6">
      <div className="flex items-center justify-between mb-2">
        <div>
          <div className="text-sm text-white/70">{title}</div>
          <div className="text-xl font-semibold">{value}</div>
        </div>
        <div className="text-sm text-white/60">{subtitle}</div>
      </div>
      <div className="mt-2 text-sm">
        {children}
      </div>
    </div>
  )
}

function ServerRow({name, status, players, cpu, ram, onClick}){
  return (
    <div className="p-3 rounded-md bg-white/4 flex items-center justify-between" onClick={onClick}>
      <div>
        <div className="font-medium">{name}</div>
        <div className="text-xs text-white/60">{players} players • {cpu}% CPU • {Math.round(ram/1024)} GB</div>
      </div>
      <div className={`text-xs px-2 py-1 rounded ${status==='online' ? 'bg-emerald-500/20 text-emerald-300' : 'bg-rose-500/10 text-rose-300'}`}>{status}</div>
    </div>
  )
}

function ServerCard({name, status, players, cpu, ram}){
  return (
    <div className="p-4 rounded-lg bg-white/6 flex items-center justify-between">
      <div>
        <div className="font-medium">{name}</div>
        <div className="text-xs text-white/60">{players} players • {Math.round(ram/1024)} GB</div>
      </div>
      <div className="flex items-center gap-3">
        <div className="text-xs text-white/60">CPU: {cpu}%</div>
        <div className={`text-sm px-3 py-1 rounded ${status==='online' ? 'bg-emerald-500/20 text-emerald-300' : 'bg-rose-500/10 text-rose-300'}`}>{status}</div>
      </div>
    </div>
  )
}

function titleFor(route){
  switch(route){
    case 'dashboard': return 'Dashboard'
    case 'account': return 'My Account'
    case 'servers': return 'Servers'
    case 'store': return 'Store'
    case 'support': return 'Support'
    case 'settings': return 'Settings'
    default: return 'Gladactyl'
  }
}
