/* eslint-disable react-hooks/set-state-in-effect */
import { useEffect, useState } from "react"

const useHasMounted = () => {
  const [hasMounted, setHasMounted] = useState<boolean>(false)

  useEffect(() => {
    setHasMounted(true)
  }, [])

  return hasMounted
}

export default useHasMounted
