import { createMemoryHistory } from 'vue-router'
import { describe, expect, it } from 'vitest'

import { createAppRouter, routes } from '@/router'

describe('application router', () => {
  it('declares eight product routes and a public fallback', () => {
    expect(routes.map((route) => route.path)).toEqual([
      '/:pathMatch(.*)*',
      '/login',
      '/register',
      '/',
      '/chat',
      '/resources',
      '/path',
      '/tutor',
      '/admin',
    ])
  })

  it('keeps unknown URLs on the public fallback with or without a session', async () => {
    for (const token of [false,true]) {
      const router = createAppRouter(createMemoryHistory(), () => token)
      await router.push('/missing/test')
      expect(router.currentRoute.value.name).toBe('not-found')
      expect(router.currentRoute.value.meta.public).toBe(true)
    }
  })

  it('redirects unauthenticated users away from protected routes', async () => {
    const router = createAppRouter(createMemoryHistory(), () => false)

    await router.push('/chat')
    await router.isReady()

    expect(router.currentRoute.value.path).toBe('/login')
    expect(router.currentRoute.value.query.redirect).toBe('/chat')
  })
})
