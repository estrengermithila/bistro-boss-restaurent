import React, { useState } from 'react';
import Cover from './Cover';
import img1 from '../assets/shop/banner2.jpg'
import { Tab, Tabs, TabList, TabPanel } from 'react-tabs';
import 'react-tabs/style/react-tabs.css';
import OrderItem from './OrderItem';
import useMenu from './useMenu';
import { useParams } from 'react-router-dom';

const Shop = () => {
     const categories = ['salad','soup','pizza','drinks','dessert']
  const {category} = useParams()
  const initialIndex= categories.indexOf(category)
    const [menu] = useMenu()
    const salad = menu.filter(item=>item.category==='salad')
    const drinks = menu.filter(item=>item.category==='drinks')
    const dessert = menu.filter(item=>item.category==='dessert')
    const pizza = menu.filter(item=>item.category==='pizza')
    const soup = menu.filter(item=>item.category==='soup')
     const [tabIndex, setTabIndex] = useState(initialIndex);

    return (
        <div>
            <div>
                <Cover img={img1} title="Our Shop"></Cover>
            </div>
            <div>
<Tabs defaultIndex={tabIndex} onSelect={(index) => setTabIndex(index)}>
  <TabList>
   <Tab>Salad</Tab>
    <Tab>Soup</Tab>
    <Tab>Pizza</Tab>
    <Tab>Drinks</Tab>
    <Tab>Dessert</Tab>
    
  </TabList>
  <TabPanel>
    <OrderItem item={salad}></OrderItem>
  </TabPanel>
  <TabPanel>
    <OrderItem item={soup}></OrderItem>
  </TabPanel>
  <TabPanel>
    <OrderItem item={pizza}></OrderItem>
  </TabPanel>
  <TabPanel>
    <OrderItem item={drinks}></OrderItem>
  </TabPanel>
  <TabPanel>
    <OrderItem item={dessert}></OrderItem>
  </TabPanel>
  
</Tabs>
            </div>
        </div>
    );
};

export default Shop;