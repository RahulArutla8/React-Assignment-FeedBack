// Feedback/index.js
import {Component} from 'react'
import './index.css'

class Feedback extends Component {
  state = {
    isFeedbackGiven: false,
  }

  onEmojiClick = () => {
    this.setState({isFeedbackGiven: true})
  }

  renderThankYouCard = () => {
    const {resources} = this.props
    return (
      <div className="thankyou-container">
        <img
          src={resources.loveEmojiUrl}
          alt="love emoji"
          className="love-emoji"
        />
        <h1 className="thankyou-heading">Thank You!</h1>
        <p className="thankyou-message">
          We will use your feedback to improve our customer support performance.
        </p>
      </div>
    )
  }

  renderFeedbackQuestion = () => {
    const {resources} = this.props
    const {emojis} = resources
    return (
      <div className="feedback-card">
        <h1 className="feedback-question">
          How satisfied are you with our customer support performance?
        </h1>
        <ul className="emoji-list">
          {emojis.map(emoji => (
            <li
              key={emoji.id}
              className="emoji-item"
              onClick={this.onEmojiClick}
            >
              <img
                src={emoji.imageUrl}
                alt={emoji.name}
                className="emoji-image"
              />
              <p className="emoji-name">{emoji.name}</p>
            </li>
          ))}
        </ul>
      </div>
    )
  }

  render() {
    const {isFeedbackGiven} = this.state
    return (
      <div className="feedback-bg-container">
        {isFeedbackGiven
          ? this.renderThankYouCard()
          : this.renderFeedbackQuestion()}
      </div>
    )
  }
}

export default Feedback
