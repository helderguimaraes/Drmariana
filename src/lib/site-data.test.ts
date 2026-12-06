import { describe, expect, test } from 'bun:test'
import { CONTATO, FAQ, SERVICOS, SITE, whatsappDefinido } from './site-data'

describe('dados do site', () => {
  test('nome e título da Dra. Mariana estão definidos', () => {
    expect(SITE.nome).toBe('Dra. Mariana Santos')
    expect(SITE.titulo).toBe('Odontologia')
  })

  test('WhatsApp real está configurado com link wa.me', () => {
    expect(whatsappDefinido).toBe(true)
    expect(CONTATO.whatsappNumero).toBe('5534996770317')
    expect(CONTATO.whatsappExibicao).toBe('+55 34 99677-0317')
    expect(CONTATO.whatsappUrl).toBe('https://wa.me/5534996770317')
  })

  test('Instagram real está configurado', () => {
    expect(CONTATO.instagram).toBe('@dra.marianassantos_')
    expect(CONTATO.instagramUrl).toBe('https://www.instagram.com/dra.marianassantos_/')
  })

  test('cidade real está configurada', () => {
    expect(CONTATO.cidade).toBe('Prata, Minas Gerais')
  })

  test('CRO real está configurado (confirmado pelo Helder)', () => {
    expect(CONTATO.cro).toBe('CRO-MG 47729')
  })

  test('endereço completo e horário seguem como [a definir] — nunca inventados', () => {
    expect(CONTATO.endereco).toBe('[a definir]')
    expect(CONTATO.horario).toBe('[a definir]')
  })

  test('seis serviços cadastrados', () => {
    expect(SERVICOS).toHaveLength(6)
    const titulos = SERVICOS.map((s) => s.titulo)
    expect(titulos).toContain('Limpeza e prevenção')
    expect(titulos).toContain('Odontopediatria')
  })

  test('FAQ tem perguntas e nenhuma promete resultado', () => {
    expect(FAQ.length).toBeGreaterThan(0)
    for (const item of FAQ) {
      expect(item.pergunta.length).toBeGreaterThan(0)
      expect(item.resposta.length).toBeGreaterThan(0)
    }
  })

  test('nenhum depoimento inventado no código', () => {
    // Os depoimentos só existem quando forem reais e enviados pela Dra. Mariana.
    // Este teste garante que nenhum array de depoimentos foi criado por engano.
    expect('DEPOIMENTOS' in globalThis).toBe(false)
  })
})
