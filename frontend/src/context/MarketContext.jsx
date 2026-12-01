
import {
    createContext,
    useContext,
    useState,
    useCallback,
    useMemo,
    useRef
} from 'react';

import { api } from '../services/api';
import toast from 'react-hot-toast';

const MarketContext = createContext(null);

export function MarketProvider({ children }) {

    const [user, setUser] = useState(null);
    const [posts, setPosts] = useState([]);
    const [favorites, setFavorites] = useState([]);
    const [categories, setCategories] = useState([]);

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const session = useRef(0);

    // Cargar los datos de forma independiente
    const refresh = useCallback(async () => {

        const currentSession = session.current;

        setLoading(true);
        setError('');

        try {

            const results = await Promise.allSettled([
                api.list(),
                api.favorites(),
                api.categories()
            ]);

            // Ignorar respuestas de sesiones anteriores
            if (currentSession !== session.current) return;

            const setters = [
                setPosts,
                setFavorites,
                setCategories
            ];

            const names = [
                'publicaciones',
                'favoritos',
                'categorías'
            ];

            const errors = [];

            results.forEach((result, index) => {

                if (result.status === 'fulfilled') {
                    setters[index](result.value);
                } else {
                    errors.push(names[index]);

                    console.error(
                        `Error cargando ${names[index]}`,
                        result.reason
                    );
                }

            });

            if (errors.length > 0) {
                const message =
                    `No se pudo cargar: ${errors.join(', ')}`;

                setError(message);
                toast.error(message);
            }

        } finally {

            if (currentSession === session.current) {
                setLoading(false);
            }

        }

    }, []);

    // Autenticación independiente de la carga
    const login = async (data) => {

        const response = await api.login(data);

        session.current += 1;

        setPosts([]);
        setFavorites([]);
        setCategories([]);

        // Establecer el usuario autenticado
        setUser(response.user);

        // Cargar datos sin bloquear el inicio de sesión
        refresh();

        return response;

    };

    // Cerrar sesión
    const logout = () => {

        session.current += 1;

        api.logout();

        setUser(null);
        setPosts([]);
        setFavorites([]);
        setCategories([]);
        setError('');
        setLoading(false);

    };

    // Crear o actualizar publicación
    const save = async (data, id) => {

        const post = id
            ? await api.update(id, data)
            : await api.create(data);

        await refresh();

        return post;

    };

    // Eliminar publicación
    const remove = async (id) => {

        await api.remove(id);
        await refresh();

    };

    // Agregar o quitar favoritos
    const toggle = async (id) => {

        if (favorites.some(post => post.id === id)) {
            await api.removeFavorite(id);
        } else {
            await api.addFavorite(id);
        }

        await refresh();

    };

    // Actualizar perfil
    const updateProfile = async (data) => {

        const updatedUser = await api.updateProfile(data);

        setUser(updatedUser);

    };

    // Filtrar publicaciones propias
    const mine = useMemo(() => {

        return posts.filter(
            post => post.user_id === user?.id
        );

    }, [posts, user]);

    return (

        <MarketContext.Provider value={{
            user,
            posts,
            favorites,
            categories,
            mine,
            loading,
            error,
            login,
            logout,
            save,
            remove,
            toggle,
            updateProfile,
            refresh
        }}>

            {children}

        </MarketContext.Provider>

    );

}

export const useMarket = () => useContext(MarketContext);
