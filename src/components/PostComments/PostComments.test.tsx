import { fireEvent, render, screen } from '@testing-library/react';
import PostComment from '.';

function apertaBotaoSimulado () {
        const botao = screen.getByTestId('btn-submit-comentario')
        fireEvent.click(botao)

}

describe('Test para o index da pasta PostComments', () => {
    test('expectativa de renderizar corretamente', () => {
        render(<PostComment/>);
        expect(screen.getByText('Comentar')).toBeInTheDocument();
    });
    test('Adicionar os comentarios', () => {
        render(<PostComment />)
        
        const comentario = screen.getByTestId('test-texteara')
        fireEvent.change(comentario, {
            target: {
                value: 'Meu novo pelúcia do kripto é jóia!'
            }
        })
        apertaBotaoSimulado()

        fireEvent.change(comentario, {
            target: {
                value: 'Minha mascara do Miranha é maneira'
            }
        })
        apertaBotaoSimulado()

        expect(screen.getAllByTestId('lista-comentario')).toHaveLength(2)
    })
})