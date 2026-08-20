import styled from '@emotion/styled';
import { Box, Typography } from '@mui/material';
import React from 'react'

export default function ContactSection() {
  return (
    <ContactWrapper>
      <h2 className="title">
        Contact Information
      </h2>

      <div className="item">
        <span className="label">Phone</span>
        <span className="value">+91 9876543210</span>
      </div>

      <div className="item">
        <span className="label">Email</span>
        <span className="value">hotel@gmail.com</span>
      </div>
    </ContactWrapper>
  )
}
const ContactWrapper = styled(Box)`
  background: #ffffff;
  border-radius: 20px;
  padding: 24px;
  border: 1px solid #e5e7eb;

  .title {
    font-size: 24px;
    font-weight: 700;
    margin-bottom: 20px;
    font-family: "Cormorant Garamond", serif;
  }

  .item {
    display: flex;
    justify-content: space-between;
    padding: 14px 0;
    border-bottom: 1px solid #f1f5f9;
  }

  .label {
    color: #64748b;
    font-weight: 500;
  }

  .value {
    color: #192236;
    font-weight: 600;
  }
`;
