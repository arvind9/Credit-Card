import {useState} from 'react'
import {
  BgContainer,
  LeftCard,
  LeftCardHeading,
  CreditCardImg,
  CCNumber,
  Text,
  CCName,
  RightCard,
  InputContainer,
  InputText,
  RightCardHeading,
} from './styledComponents'

const CreditCard = () => {
  const [ccNumber, setCCNumber] = useState('')
  const [ccName, setCCName] = useState('')

  const onChangeNumber = event => setCCNumber(event.target.value)
  const onChangeName = event => setCCName(event.target.value)

  return (
    <BgContainer>
      <LeftCard>
        <LeftCardHeading>CREDIT CARD</LeftCardHeading>
        <CreditCardImg data-testid="creditCard">
          <CCNumber>{ccNumber}</CCNumber>
          <Text>CARDHOLDER NAME</Text>
          <CCName>{ccName.toUpperCase()}</CCName>
        </CreditCardImg>
      </LeftCard>
      <RightCard>
        <InputContainer>
          <RightCardHeading>Payment Method</RightCardHeading>
          <InputText
            type="text"
            value={ccNumber}
            placeholder="Card Number"
            onChange={onChangeNumber}
          />
          <InputText
            type="text"
            value={ccName}
            placeholder="Cardholder Name"
            onChange={onChangeName}
          />
        </InputContainer>
      </RightCard>
    </BgContainer>
  )
}

export default CreditCard
