const Card = ({ children, style = {} }) => {
  return (
    <div style={{
      backgroundColor: '#2a2a2a',
      borderRadius: '12px',
      padding: '24px',
      border: '1px solid #333',
      ...style
    }}>
      {children}
    </div>
  )
}

export default Card

