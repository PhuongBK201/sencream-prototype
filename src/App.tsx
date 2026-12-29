import { useCallback, useRef, useState } from 'react'
import { ENGRAVING_VND, PRODUCTS, SCENTS } from './data'
import type { ProductId } from './data'
import TopBar from './components/TopBar'
import Hero from './components/Hero'
import ScentSection from './components/ScentSection'
import Customizer from './components/Customizer'
import type { ModalMode } from './components/Customizer'
import ReserveModal from './components/ReserveModal'
import Flagship from './components/Flagship'

export default function App() {
  const [scentId, setScentId] = useState(SCENTS[0].id)
  const [product, setProduct] = useState<ProductId>('50')
  const [engravingOn, setEngravingOn] = useState(false)
  const [engravingText, setEngravingText] = useState('')
  const [modal, setModal] = useState<ModalMode | null>(null)
  const loadTime = useRef(Date.now())

  const scent = SCENTS.find((s) => s.id === scentId) ?? SCENTS[0]
  const totalVnd = PRODUCTS[product].vnd + (engravingOn ? ENGRAVING_VND : 0)

  const closeModal = useCallback(() => setModal(null), [])
  const designAnother = useCallback(() => {
    setModal(null)
    document.getElementById('customizer')?.scrollIntoView({ behavior: 'smooth' })
  }, [])

  return (
    <div className="min-h-screen">
      <TopBar />
      <main>
        <Hero />
        <ScentSection selectedId={scentId} onSelect={setScentId} />
        <Customizer
          scent={scent}
          product={product}
          engravingOn={engravingOn}
          engravingText={engravingText}
          totalVnd={totalVnd}
          onScent={setScentId}
          onProduct={setProduct}
          onEngravingToggle={() => setEngravingOn((v) => !v)}
          onEngravingText={setEngravingText}
          onOpenModal={setModal}
        />
        <Flagship />
      </main>
      {modal && (
        <ReserveModal
          mode={modal}
          scent={scent}
          product={product}
          engravingOn={engravingOn}
          engravingText={engravingText}
          totalVnd={totalVnd}
          loadTime={loadTime.current}
          onClose={closeModal}
          onDesignAnother={designAnother}
        />
      )}
    </div>
  )
}

