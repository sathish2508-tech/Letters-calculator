// Write your code here.
import {Component} from 'react'
import './index.css'

class LettersCalculator extends Component {
  state = {
    phrase: '',
  }

  onChangePhrase = event => {
    this.setState({phrase: event.target.value})
  }

  render() {
    const {phrase} = this.state
    const lettersCount = phrase.length

    return (
      <div className="letters-calculator-bg">
        <div className="calculator-container">
          <div className="content-container">
            <h1 className="heading">
              Calculate the <br /> Letters you enter
            </h1>

            <label className="input-label" htmlFor="phrase">
              Enter the phrase
            </label>
            <input
              id="phrase"
              type="text"
              className="input"
              placeholder="Enter the phrase"
              value={phrase}
              onChange={this.onChangePhrase}
            />

            <p className="letters-count">No.of letters: {lettersCount}</p>
          </div>

          <img
            src="https://assets.ccbp.in/frontend/react-js/stop-watch-with-calculator-img.png"
            alt="letters calculator"
            className="calculator-image"
          />
        </div>
      </div>
    )
  }
}

export default LettersCalculator
