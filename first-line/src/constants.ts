import { Product } from './types';

export const PRODUCTS: Product[] = [
  {
    id: 'wool-coat',
    name: 'Signature Wool Coat',
    price: 850,
    category: 'Outerwear',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC3m20GFTALr4JnXznc6i1L2eKC_bhzJ0goBf5BMxnr8P8MGJJ8ZBIwd-JzbO7dDJut1pVQndQRr6un7IWbo6V3gCljzGsqfN7U2cMOV6EGum5KY9F9grj31XMENCfruQK3XRMCzCSqi429acjUwDvqE7o6dfDPm3PftRJ6hzRMiw-Zt8CUwGdxGYPyxOdF-dufEpAhwrTI2Uit7bpzWIBF361HwvQ97PYeb3uvFTQNqnq81KyjH_MDNokb96POPyMYSRFnjj6-eUNm',
    description: 'A structural masterpiece defining the summer silhouette.',
    colors: ['#2A2A2A', '#E5E2E1'],
    sizes: ['S', 'M', 'L', 'XL']
  },
  {
    id: 'poplin-shirt',
    name: 'Classic Poplin Shirt',
    price: 220,
    category: 'Tops',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCqi8papvzLpqWYW-Owb7eLFGWacVXZX4NQ8ox7sO6eECwYqziOz9IOngxkC94Vzcf2VzdkwPz7TFqVtNapGUkJGJB4-Fvyv8lmDHOuDOE4JXt3wgV9YwUKGhHSO3zHvztTVRHB0RDIhWnt1xh-v2zvq7lncLd5vISMh26BBdDq5zXcFjYWLDGMGKWXmfHYpnyh7xxGn7hz2_ElmxnlYYaOA_jiAHOGZpq4oMQMMBfni-IYI76PYF_ZNrLjFiQPcvQg6nGWyR_XXGHU',
    colors: ['#FFFFFF', '#000000'],
    sizes: ['S', 'M', 'L', 'XL']
  },
  {
    id: 'silk-dress',
    name: 'Silk Drape Dress',
    price: 490,
    category: 'Dresses',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBAiytm33dLlu01BqfneZiH5_xYobVS_bJdss3-eNuU3M_I3NCB0ybsypBN0QxO39mrYo65i3woik5IGEdNc_qb0V7X1WbhZz6rawwjavFO8z8mn_z4GTxJo7PBQT3nHleQ5H-4aRDmDthU2pwjoGuYPMW9ZnFOoqK5yItBd6xMRdyNmaucr7gguEZmzRdNj6qgO4a4MM1YAN0x3WT5uKdnn8F4o6ab2NJ4QYm7X2AyLZS7c365emuYL__RsoK4im4qWy2MPmY8wup0',
    colors: ['#000000'],
    sizes: ['S', 'M', 'L']
  },
  {
    id: 'cashmere-layer',
    name: 'Cashmere Layering',
    price: 340,
    category: 'Knitwear',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCHLSckTfX8l4QIvSLMCNFvJNzu7ITkwG8UvQsM2gVph2G3gsjQaAdjztrRCzFu-mTbAjUx7wNqTJBP2qTeboi0P4qnYEdUZD__ZhCiKp60oV2FC8NcSfUTEPJaMfoBvQPcaNQpIvdAfqnhCtBMIPKrjTFxmfLGbf_fAQvKkRLDrkvOC9BjvpWWhgVEEIkVozvSbSxHZGJBkWhuy88Pz6ICD5WEOMwweyGzM6fyhDBy1g7mTS3F2dY2ACEoBq-SREYF9kUq2UBuAyXB',
    colors: ['#5E5E5D', '#BDAB51'],
    sizes: ['S', 'M', 'L', 'XL']
  },
  {
    id: 'wool-blazer',
    name: 'Structured Wool Blazer',
    price: 850,
    category: 'Outerwear',
    subCategory: 'Spring/Summer 26',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBwv3OF3AmjFazA_Vnwb6-t3ptNtRiYztsYuZOg9uyyVKD68TpTm0m_LeSHoHIkddN5LeugoJ72U6_r9AqaMYq6UTwAUXcXauysL-0X9zsUuDPft4HO-KEbc2zQIOeyAbfij8FiY-osmMi8Tko2MmRRVcNyUSIv0AYnxJXzN8touFQ72npLKPSQqyP6Qkoqy5_3BjT6ysIx2Gn5kz2edCOKAV5d8KV7Cm_pMKBQDEaRiWHsDtSkaWfpLI4tHdGNMDlj-Fx4R_-liQ9_',
    colors: ['#464746'],
    sizes: ['S', 'M', 'L', 'XL']
  },
  {
    id: 'chelsea-boots',
    name: 'Calfskin Chelsea Boots',
    price: 420,
    category: 'Footwear',
    subCategory: 'Essentials',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAvI3yxKZOykSDhw8GVFDFe2u_HAX2CD7PObx6L67nSYQmpT1oQRIj5jETS0IYlmIhZ_4IKBizn-7jGZeL0UDxh7GqZtncbj3Rar6oWWUssMiHfDwHWhYGKgbCavxgKG97shBy2M89im00iTaGX9MS2r3xYoQU7jjgTyDp33YO3XeFWv6esomXXLM8s89Y4FNvQE-frBG0JUNx-MDHuR8t3tVMRxCqP4gaKk68WQ5PG0jrlMgdRHCwDsabDLcsI1js033dlZ9WyNBT6',
    colors: ['#000000'],
    sizes: ['40', '41', '42', '43', '44']
  },
  {
    id: 'silk-shirt',
    name: 'Classic Silk Shirt',
    price: 2500,
    category: 'Tops',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBe3OXWBZCkEbgmfj9LpAR3lJLXZyKTFuGMJqaZeHmbiVDLPjppo3NpeOsP1bf6JBhslbrAN1yWNKASikqu7EO3UgZk303VzXLiGWC-L1Fa8861IDO5coI79Y__RvyxZOlBX02ILOHI4mtv6IFFVTWFtylh4ppTuZUl1V6zCH3KtYSjRIt5YjREVoBbApP90iJRGES3Jco1NgZdiFtzBXFo0ynGBTho7oZSOmVAfGfj3d3DxW0Z8PvwAG6l_dx5A9w3JboKwStCIpss',
    description: 'Crafted from 100% heavy-weight mulberry silk, our Classic Silk Shirt defines understated elegance. Featuring a fluid silhouette, hidden placket, and hand-finished seams, it transitions seamlessly from daytime precision to evening allure.',
    colors: ['#FFFFFF', '#000000', '#D4AF37'],
    sizes: ['S', 'M', 'L', 'XL']
  },
  {
    id: 'gold-necklace',
    name: 'Geometric Gold Necklace',
    price: 2400,
    category: 'Accessories',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuByMqwD_n1IASMHvA_Bsy1IWhz7ukOel9UdOo5NGMcLQ_Tg2tt1aGL7VMTaN4Q5N8YtjRvQjVPb3-O9TYK6W6fSwy_NsrqqtjGlpmGO6UBZHK1h_12ivQM0z42FbroFYubETFaWQ8VaioknhE0vndeL9sPfu0SKQqnioSss409TpTlVT3S8CqjPMMwa6Wl4XFKc3SAu5bY0weyS6INqGfuMg2ywESgreIhrysGhAOe_jRlXsxw7jZVkQYK87wAh_gB_UD4X_BRwQn1K',
    colors: ['#D4AF37']
  },
  {
    id: 'wool-trousers',
    name: 'Tailored Wool Trousers',
    price: 3200,
    category: 'Bottoms',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDkKAKnERsomCSTqCcHYXzsaFEbTUC90N7u4m1X0Z5HQw8FoRDj_VwRJuDOHYebe-LJhac8_POuNVnnA1a5djRcHzzDgEl7DCb2RCyZH-LaWrgFXcMznN_NCzvujLom_ZSTTn0kan1fe0uA8PpwEq-_6dfT1jgW79xHve8l8bdISnBe9idW83TeyzgMdZq1hm0CykSq3yWyavAsfTfhg2LJBXepKqVOUzyGqd5Vnglz0-kGOV5kgGkNjSkQA_O7GHCUinvB7LsV1u2X',
    sizes: ['46', '48', '50', '52']
  },
  {
    id: 'white-blazer',
    name: 'Oversized White Blazer',
    price: 7600,
    category: 'Outerwear',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCCAzQkhBixXmAOcLHhdcwi96Fb-5zHAgdpJzLugu6D7QGZr-ydDENdgamfWoelTBPwEbK8WOu_nWgeS4WfZN0RPuwe1YzTMnRET9E5JW7O67lS0TNkTeqmipU38Wl6_nq0XMRSlBeGGH3Ofl9IQ67ME_InZY9a8LD-td4CYZ9QOkNMVX_zjYcObuoNm2COHS5eV4e7MHeA2WWNVPdVQWaegb-e1Nj4zSDva9U9pytVWzPynaU1v4NFqVUWFEEWPmFNUf4t2Vw4tler',
    sizes: ['S', 'M', 'L']
  }
];
