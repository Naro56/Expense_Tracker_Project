import { dashboard, expenses, transaction, trend } from "./icons";
import React from 'react'
import avatar from '../img/avatar.png'
import styled from 'styled-components'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  faChartLine,
  faCreditCard,
  faTag,
} from '@fortawesome/free-solid-svg-icons'

export const menuItems = [
  {
    id: 1,
    title: 'Dashboard',
    icon: dashboard,
    link: '/dashboard',
  },
  // {
  //   id: 2,
  //   title: 'View Tansaction',
  //   icon: transaction,
  //   link: '/dashboard',
  // },
  {
    id: 3,
    title: 'Income',
    icon: trend,
    link: '/dashboard',
  },
  {
    id: 4,
    title: 'Expense',
    icon: expenses,
    link: '/dashboard',
  },
]