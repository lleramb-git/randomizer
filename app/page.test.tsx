import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import RuletaPage from './page'

// Mock de los componentes pesados para aislar la lógica de la página
vi.mock('@/components/Ruleta', () => ({
  default: ({ onAnimacionCompleta }: { onAnimacionCompleta: () => void }) => (
    <div data-testid="ruleta">
      <button data-testid="completar-animacion" onClick={onAnimacionCompleta}>
        Completar animación
      </button>
    </div>
  ),
}))

vi.mock('@/components/MemeDisplay', () => ({
  default: ({ url }: { url: string }) => <img data-testid="meme-display" src={url} alt="meme" />,
}))

vi.mock('@/components/Resultados', () => ({
  default: ({ onReiniciar }: { onReiniciar: () => void }) => (
    <div data-testid="resultados">
      <button data-testid="btn-reiniciar" onClick={onReiniciar}>
        Volver a girar
      </button>
    </div>
  ),
}))

describe('RuletaPage', () => {
  it('muestra el botón de girar en estado inicio', () => {
    render(<RuletaPage />)
    const boton = screen.getByRole('button', { name: /girar/i })
    expect(boton).toBeInTheDocument()
    expect(boton).not.toBeDisabled()
  })

  it('el botón de girar está disabled cuando estado === girando', () => {
    render(<RuletaPage />)
    const botonGirar = screen.getByRole('button', { name: /girar/i })

    // Pulsar el botón para pasar a estado 'girando'
    fireEvent.click(botonGirar)

    // En estado 'girando', el botón visible debe estar deshabilitado
    const botonDeshabilitado = screen.getByRole('button', { name: /girar/i })
    expect(botonDeshabilitado).toBeDisabled()
  })

  it('muestra la ruleta y el meme mientras está girando', () => {
    render(<RuletaPage />)
    fireEvent.click(screen.getByRole('button', { name: /girar/i }))

    expect(screen.getByTestId('ruleta')).toBeInTheDocument()
    expect(screen.getByTestId('meme-display')).toBeInTheDocument()
  })

  it('transiciona a resultado al completar la animación', () => {
    render(<RuletaPage />)
    fireEvent.click(screen.getByRole('button', { name: /girar/i }))
    fireEvent.click(screen.getByTestId('completar-animacion'))

    expect(screen.getByTestId('resultados')).toBeInTheDocument()
  })

  it('vuelve a inicio al reiniciar', () => {
    render(<RuletaPage />)
    fireEvent.click(screen.getByRole('button', { name: /girar/i }))
    fireEvent.click(screen.getByTestId('completar-animacion'))
    fireEvent.click(screen.getByTestId('btn-reiniciar'))

    expect(screen.getByRole('button', { name: /girar/i })).not.toBeDisabled()
    expect(screen.queryByTestId('resultados')).not.toBeInTheDocument()
  })
})
