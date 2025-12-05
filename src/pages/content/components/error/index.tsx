type ErrorPropsT = {
  title: string
}

export function Error({ title }: ErrorPropsT) {
  return (
    <div>
      <p>
        Something went wrong, couldn't find {title}
      </p>
    </div>
  )
}
