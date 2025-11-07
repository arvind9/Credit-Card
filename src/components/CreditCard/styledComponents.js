import styled from 'styled-components'

export const BgContainer = styled.div`
  display: flex;
  height: 100vh;
  width: 80%;
  font-family: Roboto;
  margin: auto;
  box-shadow: 2px 2px 8px 8px rgb(0 0 0 / 20%);
`
export const LeftCard = styled.div`
  background-color: #344e7a;
  width: 50%;
  display: flex;
  flex-direction: column;
  justify-content: space-around;
  align-items: center;
`
export const LeftCardHeading = styled.h1`
  color: #fff;
  font-size: 45px;
  border-bottom: 4px solid #f1d86f;
  padding-bottom: 5px;
`

export const CreditCardImg = styled.div`
  background-image: url('https://assets.ccbp.in/frontend/hooks/credit-card-bg.png');
  width: 90%;
  border-radius: 30px;
  padding: 45px;
  background-size: cover;
  background-position: center;
  height: 320px; /* Fix height to prevent shifting */
  position: relative;
  color: white;
  display: flex;
  flex-direction: column;
  justify-content: flex-end; /* Keeps text near bottom */
`
export const CCNumber = styled.p`
  color: #fff;
  font-size: 46px;
  font-weight: 900;
  margin-top: 90px;
`
export const Text = styled.p`
  font-size: 15px;
  color: #fff;
  margin-bottom: 30px;
`

export const CCName = styled.p`
  color: #fff;
  padding: 20px:
  // font-size: 40px;
  // font-weight: 800;
  font-size: 18px;
  font-weight: bold;
  letter-spacing: 2px;
  position: absolute;
  bottom: 20px; /* Fix position inside card */
`
export const RightCard = styled.div`
  width: 50%;
  display: flex;
  justify-content: center;
  align-items: center;
`
export const InputContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 90%;
  height: 50%;
  border-radius: 10px;
  box-shadow: 2px 2px 8px 8px rgb(0 0 0 / 20%);
  padding: 20px;
`
export const InputText = styled.input`
  margin: 15px;
  padding: 10px;
  width: 80%;
  outline: none;
`
export const RightCardHeading = styled.h1``
