import React, { Component } from 'react';
import PropTypes from 'prop-types';

class AuthorInfo extends Component {
  constructor(props) {
    super(props);
    this.state = {
      loading: true,
      bio: '',
      books: []
    };
  }

  componentDidMount() {
    console.log('Component mounted for author:', this.props.author);
    
    // Simulate API call
    this.timer = setTimeout(() => {
      this.setState({
        loading: false,
        bio: `${this.props.author} is a great writer.`,
        books: ['Book 1', 'Book 2', 'Book 3']
      });
      console.log('Data loaded');
    }, 1000);
  }

  componentWillUnmount() {
    console.log('Unmounting component');
    clearTimeout(this.timer);
  }

  render() {
    if (this.state.loading) {
      return <div>Loading author details...</div>;
    }

    return (
      <div className="mt-2">
        <p><strong>Bio:</strong> {this.state.bio}</p>
        <p><strong>Top Books:</strong></p>
        <ul>
          {this.state.books.map((b, index) => (
            <li key={index}>{b}</li>
          ))}
        </ul>
      </div>
    );
  }
}

AuthorInfo.propTypes = {
  author: PropTypes.string.isRequired
};

export default AuthorInfo;
