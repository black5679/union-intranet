import type { Stat } from "../../types/dashboard";
export function StatCard({stat}:{stat:Stat}) { const Icon=stat.icon; return <article className="stat-card"><span className={`stat-icon ${stat.tone}`}><Icon/></span><div><small>{stat.label}</small><div><strong>{stat.value}</strong>{stat.trend&&<b>{stat.trend}</b>}</div><p>{stat.detail}</p></div></article> }
