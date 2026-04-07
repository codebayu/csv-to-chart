import { create } from "zustand"
import { persist } from "zustand/middleware"

interface IOilLossesData {
  date: string
  value: number
  standard: number
}

export interface InitialOilLossesState {
  dataCsv: Array<IOilLossesData>
  hasHydrated: boolean
  monthLabel: string
  maxYValue: string
}

export interface InitialOilLossesAction {
  setDataCsv: (dataCsv: Array<IOilLossesData>) => void
  setHasHydrated: (state: boolean) => void
  setMonthLabel: (label: string) => void
  setMaxYValue: (value: string) => void
}

export const useOilLossesStore = create<
  InitialOilLossesState & InitialOilLossesAction
>()(
  persist(
    (set) => ({
      hasHydrated: false,
      dataCsv: [],
      monthLabel: "",
      maxYValue: "2",
      setDataCsv: (dataCsv: Array<IOilLossesData>) => {
        set({
          dataCsv,
        })
      },
      setHasHydrated: (state: boolean) => {
        set({
          hasHydrated: state,
        })
      },
      setMonthLabel: (label: string) => {
        set({
          monthLabel: label,
        })
      },
      setMaxYValue: (value: string) => {
        set({
          maxYValue: value,
        })
      },
    }),
    {
      name: "oil-losses",
      onRehydrateStorage: (state) => {
        return () => state.setHasHydrated(true)
      },
    }
  )
)
