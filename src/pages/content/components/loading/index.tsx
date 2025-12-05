type LoadingPropsT = {
  title: string
}

export function Loading({ title }: LoadingPropsT) {
  return (
    <div>
      <p>
        Looking for {title}
      </p>
    </div>
  )
}
