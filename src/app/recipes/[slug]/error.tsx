'use client'


export default function Error({ error }: { error: Error }) {
  return <p>Произошла ошибка: {error.message}</p>
}
