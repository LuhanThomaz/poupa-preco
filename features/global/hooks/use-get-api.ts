import axios, { AxiosError, CancelTokenSource } from "axios"
import { useCallback, useEffect, useState } from "react"

export function useGetApi<T = any>(
    path: string,
    params?: Record<string, any>,
    mock?: T
) {
    const API_URL = process.env.EXPO_PUBLIC_API_URL || "http://localhost:3000"
    const enviroment = process.env.NODE_ENV || 'development'

    console.log(`${API_URL}${path}`)

    const [data, setData] = useState<T | null>(null)
    const [isLoading, setIsLoading] = useState<boolean>(false)
    const [error, setError] = useState<string | null>(null)

    const fetchData = useCallback(async (cancelToken?: CancelTokenSource) => {
        try {
            setIsLoading(true)
            setError(null)

            const { data: response } = await axios.get<T>(
                `${API_URL}${path}`,
                {
                    params,
                    cancelToken: cancelToken?.token
                }
            )
            console.log('Requisição realizada')
            setData(response)
        } catch (err) {
            console.log(`Erro: ${err}`)

            if(enviroment == 'development' && mock){
                setData(mock)
            }

            if (axios.isCancel(err)) return
            const e = err as AxiosError
            setError(e.message || "Erro interno ao buscar dados")
        } finally {
            setIsLoading(false)
        }
    }, [API_URL, path, JSON.stringify(params)])

    useEffect(() => {
        const source = axios.CancelToken.source()
        fetchData(source)
        return () => {
            source.cancel("Requisição cancelada ao desmontar o componente.")
        }
    }, [fetchData])

    return {
        data,
        isLoading,
        error,
        refetch: fetchData
    }
}
