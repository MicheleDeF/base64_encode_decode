# base64_encode_decode


### base64Encode and base64Decode with node js

Install package with npm 


```sh
npm i @micheledef/base64_encode_decode

```

Usage

CommonJS syntax

```sh
const { base64Encode, base64Decode } = require('@micheledef/base64_encode_decode');

let data = "Hello World";
let encode = base64Encode(data);
console.log(encode);
//output SGVsbG8gV29ybGQ=

let decode = base64Decode(encode);
console.log(decode);
//output Hello World
```

Module syntax

```sh
import { base64Encode, base64Decode } from '@micheledef/base64_encode_decode';

let data = 'Hello World';
let encode = base64Encode(data);
console.log(encode);
//output SGVsbG8gV29ybGQ=

let decode = base64Decode(encode);
console.log(decode);
//output Hello World
```





