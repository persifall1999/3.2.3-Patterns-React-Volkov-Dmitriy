import { useEffect, useReducer } from 'react'
import './App.scss'
import { initialState, launchReducer } from './launchReducer'
import { MantineProvider } from '@mantine/core'
import type { ApiResponse } from './launch'
import { PortalModal } from './modules/PortalModal'
import { LaunchList } from './components/LaunchList'

export default function App() {
  const [state, dispatch] = useReducer(launchReducer, initialState)

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;

    const fetchLaunches = async () => {
      dispatch({type: 'FETCH_START'})
      try {
        const response = await fetch('https://kata-spacex.onrender.com/api/launches ', { signal })
        if (!response.ok) throw new Error('Не удалось загрузить данные')
        const data: ApiResponse = await response.json()
      dispatch({type: 'FETCH_SUCCESS', payload: data.launches || []})

      } catch (e) {
        if (e instanceof Error && e.name === 'AbortError') {
        return; 
      }

        dispatch({type: 'FETCH_ERROR', payload: e instanceof Error ? e.message : 'Ошибка' })
      }
    };

    fetchLaunches();

    return () => {
      controller.abort()
    };
  }, [])

  return (
    
      <MantineProvider>
        <LaunchList
        launches={state.launches} 
        loading={state.loading} 
        error={state.error} 
        onSeeMore={(launch) => {
          dispatch({type: 'OPEN_MODAL', payload: launch})
        }}/>

        <PortalModal 
            launch={state.selectedLaunch} 
            onClose={() => {dispatch({type: 'CLOSE_MODAL'})}}
            />
      </MantineProvider>
    
  )
}

