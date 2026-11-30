import {createContext,useContext,useState,useCallback,useMemo} from 'react';import {api} from '../services/api';
const MarketContext=createContext(null);
export function MarketProvider({children}){const [user,setUser]=useState(null),[posts,setPosts]=useState([]),[favorites,setFavorites]=useState([]),[categories,setCategories]=useState([]);
 const refresh=useCallback(async()=>{const [p,f,c]=await Promise.all([api.list(),api.favorites(),api.categories()]);setPosts(p);setFavorites(f);setCategories(c)},[]);
 const login=async d=>{const r=await api.login(d);try{await refresh();setUser(r.user)}catch(e){api.logout();throw e}};
 const logout=()=>{api.logout();setUser(null);setPosts([]);setFavorites([]);setCategories([])};
 const save=async(d,id)=>{const p=id?await api.update(id,d):await api.create(d);await refresh();return p};const remove=async id=>{await api.remove(id);await refresh()};const toggle=async id=>{if(favorites.some(p=>p.id===id))await api.removeFavorite(id);else await api.addFavorite(id);await refresh()};const updateProfile=async d=>setUser(await api.updateProfile(d));
 const mine=useMemo(()=>posts.filter(p=>p.user_id===user?.id),[posts,user]);
 return <MarketContext.Provider value={{user,posts,favorites,categories,mine,login,logout,save,remove,toggle,updateProfile,refresh}}>{children}</MarketContext.Provider>}
export const useMarket=()=>useContext(MarketContext);
