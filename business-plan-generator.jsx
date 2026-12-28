import { useState, useRef, useCallback, useEffect } from "react";
import { BarChart, Bar, Cell, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ReferenceLine, ResponsiveContainer } from "recharts";

const GREEN="#D0B16F",GREEN_DARK="#1F7A7C",GREEN_LIGHT="#EAF0F9",AMBER="#29384A",AMBER_LIGHT="#EAF0F9",RED="#B14A38",RED_LIGHT="#FDEEEB";
const LOGO_SRC="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQEASABIAAD/4QAiRXhpZgAATU0AKgAAAAgAAQESAAMAAAABAAEAAAAAAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCANIA0gDASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwD6pooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKYsqNIYw6mQAEqDyAehxT6ACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACkdgqlicAc0tZXie6+yaLcODhmGxfqeKipNQi5PoOKu7HHabqxHis3W47J5TG2R/Ceg/QV6NXjvuOCDkH3r1fTLxL6xhuE/jUEj0PcfnmvPy+tzc0X6nTiIKNrFuiiivTOUKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKrSX9rGxWS4hRh1DOAalyUd2FizRVI6nZ5/4+7f8A7+Cl/tOy/wCfu3/7+Cl7SPcfKy5XD+Pb4SXUNkh/1Y3v9T0H6frXT3Gs2EEZd7uDA9HBJ/AV5nf3TXd9cTsTiRywz2Hb9AK4cfXSp8sXub0KbbuyGuz8A3u6G4tGPKHzFHsev6/zri81o+G7wWGrwzOcRHKOfQH/AOvivNw1T2VRSOutHngep5oqkNTsP+fy3/7+Cl/tOx/5/Lf/AL+CvoPaR7nm2fYuUVT/ALTsf+fy3/7+CnR39rKwWK5hdj2VwTR7SPcLMtUUUVYgooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAK898SeGZbFWuLLdNb5JZP4k/wAa9Co61hXoRrKzLp1HB3R4xijFd74h8LLcs1xp+I5jy0Z4Vj7ehrhZY3ikaOVSrqcFT1FeHXoTpOzO+lNTV0MxRilorA02YlFLRQNiUYpaktrea6mEVvG0kh6Af54o30QtiLFdV4c8MSXBS5vw0UQ5VBw5Pr7D9a19B8Mw2Yjnuz5tyBwD91D7e/vXTAV62GwP2qn3HJVr392IUUUV6hyBRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFZOvaLb6tBiRQsy/ckA5Ht9K1qy/El4LLR55M4dhsT3J4rKsouD5ti6bakrHlpGHZf7pxRSUtfNM9MKKKKCiazgFxcxRFxGHcLuPbJxXqGj6TbaXAUtl+ZvvuerV5SCQQR1HIr1fRbz7bpttODu8xASffvXpZbyuTvucmJvbTYv0UUV7BxBRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABXGfEG5H+iWwPrKR+g/rXZ15d4nuvtmtXDg5VCIl+i//AF81w5hU5KTXVm1CPNIyqns7S4vZhFaRNLIew4AHqT2rV0Hw7cakwllDQ2vd+jMPb/Gu+0/TrewgEVrGFHc92+prz8PgpVXzT0R01Kyhotzlh4K/0MFbjF33P8Brlbu1ns52huYyjqfqD9D3r15RVPU9NttRh8q6TIH3SOGU+oPau2vgIuP7vRmMMRJP3jyeu4+H92ZLW4tnOWjfePof/r5/OsHXfD1zpjl48zWpPD9x9f8AGn+Dbn7PrkSE4WZSh+vUfyriwynRrKMjapapC6PSKKKK9488KKKKBhRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAQXxlWzmNuMzBDsHvjiuW0HwthhPqeGbO7yO3/Aj3+ldhRWNSjGo05dC4zcU0hqIEUKgAUcACnUUVsQFFFFADXUMMEZHpXPXXhO1e7iuLSV7UowYqoyOD2HaujoqJ04z+JFKTWwUUUVZIUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABVTVL+HTrN7i4OFXoO7H0HvUt7cx2ds887BYkGWY9q801vVZdVu97cIMiGP0/+ua5cVX9lHTdmtKk6j8jpfC91d6nqN1eSuy26rsSMHjOc/pj9a6wVnaHYrp+mRQAfMBuc+rHrWgDWlCDhBKW5E5XloLRRRWxIUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUycMYm8sgPj5SfWuG0/xTe2tyYdUVZEU7ZCAAyEfoRWNStGk1zdS4wctjvKKr2N5Be26zWzh4z3H+etWK0jJSV0QFFFFUAUUUUAFFFFABRRRQAUUUUAFQ3FzBbruuJY419XYCub8R+JhaSNa2O151GHfqEPoPU1xNxczXMpkuJGkY9ya8/EY6NJ2jqdFPDuSuz0Z/E2lq2DcEn/AGUYj+VOi8SaVI4UXar7upUfmRXmZwaG5rk/tKp2Nvq0e57FHIkiBkZWU9CDkGnV5Jp1/c6fKXtZWTONy9m+teheH9ch1WPYR5dyo+ZCevuD3rvw+MjW0tZmFSg4K/Q2aKKK7DAKKKKACiiigApssixozuwVVGSScACnV5/4s8QG8Y2lk3+jA/M//PT/AOt/OsMRXjQjdmlOm5uyKfiHWpNVnwMpaqfkT+9/tGpfCGni81ZZnGY7cb8erH7v8qwVNel+F9P/ALP0qJGH71/nc/y/TFeTh4PE1uaWx11WoQ5UbIFFFKa9w4NwooopgFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFcx4s0I3ifabRR9oUHcoH+sH+NdPQRms6tKNWPLIqE3B3R5HYXtxYS+ZayMjHqM8H6iu40bxRa3gEV1i3m7bj8rfQ/41R8XeHt7Pf2SjceZkA6/7QrjGFeMqlXBy5HqjstGtE9lBBFFeb6H4guNOURP++t/7jHp9D2+n8q7nS9TtdSgEtpKGU9VPBX6ivToYuFbRaM5qlJwZfooorqMgooooAKKKKACsfxPqn9maeTHg3EnyxgnGPU/hWxXnPje9Nxq/kAfLbrtznqx5P8ASuXF1fZ035mtGCnOzOfooor589JKwZNGaKKBhU1lcy2d3FcQNtdD+ft9KhooWj5kFrnrunXaX1jDcR/dkXOPT1qzXIfDu4ZrW7tm6RMGH/As/wCFdfX0mHqOrTUmeVUjyScQooorYgKKK5PxZr/kA2lk/wC+6SOD9z2Hv/KsqtWNKPNIuEHN2RV8Za95itYWT/KeJXHcf3RXG4p5OaSvn6tWVWXNI9GEFTRr+FbD7fqiBxmKHEre+Og/PH5V6cq4rD8H6eLLSY3YYlnAdvYdh+XP41u17WDo+zpq+7OGtPmkFFFFdRiFFFFMAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAK4TxdoJtibyyT9wcmVFH3D6j2/lXd0jKGUqwBB4INY1qMa0eWRcJuDujxxTUkE0lvIJIHaOUdGU9K3/FegnT2N1aKTZnllH/LP/wCtXNbq+eq0pUZcsj0oTVRXR22h+LFcCLU12N085R8v4jtXXoyuoZCCp5BFeNsK0tF1u60qT92RJCesb9Pw9K78NjnH3Z7HPUw19YnqdFZGja9a6mNqHy5h/wAs2PJ+nqK169WFSNRXi7nHKLi7MKKKKsQV5f4u/wCRivPqv/oIr1CvO/G9oYdZM4A2zqD+I4P9K8/MYt01Y6MM/fOdooNFeG2d4UUUVQwooooA634eHF1eD1Rf5mu5rkPh7bstvd3DdHZVX8M/4119e/gv4KPMr/xGFFFZ2uarDpNoZpRuY/cQHBY10ykoq7M0nJ2RR8Va0NMtjFF/x8yqdn+yPWvONxLEk5J65qW7uZby4eadyzscknt7D2qKvn8TXdaV+h6VKmoLzCtXwzYf2hq0cbjMKfO/0Hb8ayq9G8Haf9j0pJHGJZwHb2HYf59aeEo+1qK+yJrz5YnQCigUV9CecFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFADZEWRGR1DKwwQe9eZ+KNIGl3oMI/0eUZT29vwz/nFenVBeWsN7btDcRrJG3ZhmuXFUFWjbqaUqjpu54+KWtPxDpL6Te7B81u/MbevqD71mV4M4Om+WR6SmpK6FVirAqSCOhFdRo/iya2xHfIZouzj74+vrXLUtVTqypO8SakVJWZ67Z3cF5Csts4eNhkEVYryG0vrmxk32krRnuOx+ors9D8WwXJEWohYJscP/AAsf6V69DGxnpLRnFUoOKujqz0rG8T6adR01xEu6eP5ox6n0/EVsKwYAqQQehFLXZUgqkXF9TGLcXdHjRGDRXfeIvDUd8zXVq6xXB+8CPlf6+h964i7tZ7SUx3MTRuOMMK+erYWdJ67HpU6imivRRRWJo3YKsafaSX15Hbwj5nOM9lHcmrWmaLe6hIoiiKxHrK3Cj/GvQdF0a30qLbCN0h+9IRya68LhXVd2tDGpXjFabluyto7S1jghUKiKFAFWKKr313FZWzz3DbY0GSa9zSEddkefuR6pfwadatNcNgDoO7H0HvXmOr6jNqd688x4PCL/AHV9Kl1vVZtVujJISIl4jj7KP8fes6vFxWKdR8sdjuoUuVXe4UUUVwJWOjY0PD9idQ1aCIrmMHfJ/uivVQuAAK5nwTpgtrA3briW45+idvz6/jXT17+CpezhfuefXmpS0Ciiiu0wCiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAqapYw6jZvb3C5VuQe6nsRXmOr2E2mXjQTjPdW7MPWvWaz9Z0yHU7UxTDkco3dT61xYrCqqrrc3oVeR2ex5UDxRU99ZTWFy0Fwu1x+RHqPaoa8OUXB8r3O+9xtFFFIo1dG1y60t8IfNhPWNj/L0rvNI1yz1IYik2SjrG/B/wDrivLqBlWDKSGHQjqK66OMnS0eqMKlGMtep7NUU0Ec6FJUV1PZlBFcNo/i6e3xHqCmeMcBxww+vrXQp4q0ls5uGX/ejb/CvVhiqU1e5xypTi7WLL+H9Lc/NZQ/8BBX+VS2ukWFo5a3tYkY99uT+ZqsviXSWz/pi/irD+lIfE2kj/l7U/RWP9KalQ6NfgK1R9zYxilFc/L4u0xMbWlf/dTp+dVJvGlsoBhtZpAe5IH+NN4ulHeQezm+h09zPHbQPNO4SJBlmPQCvNPEetSarcYXK2yH5U9fc1FrOt3eqtiZgsIORGvT6/WsuvMxOM9p7sdjro4fl96W46iiivPR0NhWhoNkL/VIYWGY87nH+yOtZ9d14DsDHZteyDDTcIPRB/jXThqXtaiiZVp2idYoCgADAHaiiivoTzQooopgFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAZeu6TFqtrsf5ZlyY5O6n/D2rzO7t5bS4eC4QpKnDCvYKwvFGiDVbbdCVS7QHYxHDD0NcGLwvOueO50Ua3L7stjzgUGiVHhleOZCkiHDKex9KQGvDsd6dxKKKKYWCiiigYUUUUAFFFFABRRRQAUUUUCZa0uxfUb+K1jOA5+c4zhe9esQQrDCkcYwqAACuW8BaeYraS+kAzN8sfH8I6n8T/Kutr28BR9nT5nuzz68+Z2Ciiiu85wooooGFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFAHO+KdATUojPAAt0o5/2x6V50QUYqwwRxXs9cl4s8PfaQbyyUeeB+8QD7/v8AWvMxmEv+8gtep1UKtvdkcNRRRXkHancKKKKBhRRRQAUUUUAFFFFABVnTbN7++ito87nPUDOB3P5VWruvAumbLRr6YZeX5Y8/wp/9c5/Kt8NS9rNIyq1ORXOotoUggjijACIoUCpKMUV9ElY8zcKKKKYBRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFAHn/jmxS2vo7lBtWfdvx03DH881zNejeOLbztCdwMtC6uPpnB/Q15zXgY2moVNOp6OHleIUUUVyG4UUUUAFFFFABRRRQAV63pUS2+nW8SfdWNQPyrySvZIxtRR7V6eWrWTOPFvRIdRRRXrnGFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFAFfUIBc2U8DdJI2T8xXkJGCRXsxryXWoFtdXu4VGFWQkfjz/WvKzGO0jrwstWinRRRXlHaFFFFABRRRQAUUUUAWtJj87VLSIn5WlXP5j/69eudq8t8Lf8AIwWWP7xP4bTXqXevYyxe42cOKd2kFFFFekcgUUUUDCiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACvNPGq48QTHP3lU/pivS64L4gxqt/bOB8zRkE/Q/wD164cwV6VzfDO0zlqKKK8M7wooooKCiiigAooooA6TwJCr6u8jjIjjOPqSB/jXoOK474dxgxXsv8LFAPwB/wAa7KvewKtRR5td++FFFFdZiFFFFMAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigArhfiH/wAfdn/uN/Ou6rhPiF/x92f+438648e7UWbUP4iOUooorwT0tgooooAKKKKACiiigD0TwPE0WhgsMb5GYfTp/SuhFZ3h6D7NollGRhhGCfqeT/OtLvX0mHjy04o8mbvJsKKKK2JCiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigArgPiAc6rbj0hH/oRrv68z8Zyl/EE69kVVH5VwZg7UrG+HV53MWiiivDZ6AUUUUxhRRRQAVY0+Fri/toR0kkCn6VXrf8EW/na4jkZWJGbPv0H860ow55pEVJcquejgAAAdBRRRX0x5QUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABXlPiWUTa9euhyu/aD9BivVXO1GPoM1445DOzY+8xNeZmU7RjHudWFWrYyloorxjtCiiiqGFFFFABXY/DyFt95KV4+VQfwJP8xXHV6b4Rt/s2hW6sMO48w++en6YruwEOarfsc+IlaBs0UUV7h54UUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFAGd4hlaHRbx0+8Imx+WK8rr0TxxceTorRg4aZgv4dT/KvO68TMZXmkd2G+ESiiiuA6gooooAKKKKAJbSBrm5igT70jBR+Jr16FBHEiAABVAGK888EWvnax53aBCfxPAr0YV7GXQtFy7nBiXqkFFFFekcwUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFAHDfEGcPdWkA6orOfxOB/I1yda3iqYTa7dENkK3l/TAGf1zWTXzeKnz1Wz0qUeWKEooorE2CiiigAoop9vE088cSffdgqj3NAm7Hd+BLIwWMtw64aZ+P90cfzzXUVFaQrbW0UKfdRQoqWvpaNNUoKKPKnLmdwooorUkKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACorqbyLaWXbu2IW2jqcCpaDQB447M7MzHLMck+ppp6V6+beI9YkP4UfZYP8AnjH+VeS8sv8Aa/A61ifI8eNJXsYtof8Ankn/AHzR9mh/55J/3zR/Zf8Ae/Af1vyPHKK9j+zQ/wDPJP8Avmj7ND/zyT/vmj+y/wC9+AfW/I8eroPBdhJc6slwY/3MHzbv9og8V6D9nh/55J/3yKlAAGAMCtKWXqElJu5MsTdWSCiiivSOUKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigD/9k=";
const legalOpts=[{v:"meets",l:"Meets all obligations",s:"Tax, licences, employment, insurance and compliance are in order",color:GREEN,bg:GREEN_LIGHT},{v:"partial",l:"Partially meets obligations",s:"Some requirements are in place, others still being addressed",color:AMBER,bg:AMBER_LIGHT},{v:"notyet",l:"Not yet",s:"Legal and compliance requirements still to be set up",color:RED,bg:RED_LIGHT}];
const onlineCh=[{id:"oWeb",label:"Web",ph:"Website or app URL"},{id:"oFb",label:"FB",ph:"Facebook page URL"},{id:"oIg",label:"IG",ph:"Instagram handle"},{id:"oLi",label:"LI",ph:"LinkedIn URL"},{id:"oOther",label:"Other",ph:"Other social/platform"}];
const contactCh=[{id:"cName",label:"Name",ph:"Full name"},{id:"cEmail",label:"Email",ph:"Email address"},{id:"cMobile",label:"Mobile",ph:"Mobile number"}];
const expCats=[
  {id:"xAcct",l:"Accounting",ph:"e.g. 200 (monthly accounting fee)"},
  {id:"xComms",l:"Communications",ph:"e.g. 150 (phone, internet)"},
  {id:"xCon",l:"Contractors",ph:"e.g. 1000 (web developer, designer)"},
  {id:"xEquip",l:"Equipment",ph:"e.g. 500 (repairs, maintenance)"},
  {id:"xGen",l:"General",ph:"e.g. 100 (sundries, gifts)"},
  {id:"xIns",l:"Insurance",ph:"e.g. 1200 (assets, public liability)"},
  {id:"xLegal",l:"Legal",ph:"e.g. 1500 (IP advice, trademark)"},
  {id:"xOffice",l:"Office",ph:"e.g. 800 (cleaning, stationery)"},
  {id:"xMkt",l:"Marketing",ph:"e.g. 500 (social ads, SEO, collateral)"},
  {id:"xProp",l:"Property",ph:"e.g. 1200 (rent, outgoings)"},
  {id:"xTeam",l:"Team",ph:"e.g. 5000 (salaries, wages, PAYE)"},
  {id:"xTravel",l:"Travel",ph:"e.g. 300 (flights, accommodation)"},
  {id:"xVeh",l:"Vehicle",ph:"e.g. 600 (lease, fuel, maintenance)"},
  // Non-cash. It belongs in the profit statement, because a bank reading a
  // plan with no depreciation is reading an overstated profit - but it must
  // never leave the bank, and it carries no tax to reclaim.
  {id:"xDepn",l:"Depreciation",ph:"e.g. 500 (non-cash)"},
  // Like depreciation, this reduces profit without leaving the bank a second
  // time - the money already went out inside the loan repayment in Other
  // transactions. Putting it here is what stops a plan with debt showing no
  // finance cost at all.
  {id:"xInterest",l:"Interest and finance costs",ph:"e.g. 300 (already inside your loan repayment)"},
  {id:"xOtherExp",l:"Other expenses",ph:"e.g. 200 (anything not covered above)"}
];
// The three tax rows carry `lfn` rather than a fixed label, so they read in
// whatever the business calls its tax - GST, VAT, HST, Sales tax - taken from
// the name chosen in Step 5. `auto` marks the rows the user cannot type into,
// because they are derived from the rate and the payment months.
//
// Why three rows and not one. Sales, costs and expenses are entered
// tax-exclusive, so none of the tax appears in the trading lines. The tax
// charged to customers sits in the bank until the return is filed, and the tax
// paid to suppliers leaves it the moment they are paid. Showing only the
// remittance - as this did until now - deducted money that had never been
// added, and understated closing cash by the whole liability. The three rows
// also map onto a GST return: collected is Box 5, credits Box 11, and the two
// netted is Box 15.
const txCats=[
  {id:"txLoan",l:"Loan transactions",ph:"e.g. 50,000 borrowed (money in), -2,000 repayment (money out)"},
  {id:"txAsset",l:"Asset transactions",ph:"e.g. -15,000 vehicle bought (money out), 4,000 equipment sold (money in)"},
  // These two are CASH rows: the tax part of money actually banked or actually
  // paid out. "Collected on sales" read as the return figure - what you charged
  // and declared - so on the invoice basis, with customers paying a month late,
  // a month showing 5,000 of sales and nothing in this row looked like an
  // error. It was not; the label was.
  {id:"txTaxColl",l:"Tax received from customers",lfn:function(w){return w+" received from customers";},auto:true},
  {id:"txTaxCred",l:"Tax paid to suppliers",lfn:function(w){return w+" paid to suppliers";},auto:true},
  {id:"txTax",l:"Tax paid",lfn:function(w){return w+" paid";},auto:true},
  {id:"txTaxOther",l:"Tax payments other",ph:"e.g. 2000 income tax refund, -1000 withholding tax payment"},
  {id:"txNeedCap",l:"Funding to start or grow",auto:true},
  {id:"txDraw",l:"Drawings to the owner",auto:true},
  {id:"txTaxAside",l:"Set aside for income tax",auto:true},
  {id:"txOther",l:"Other transactions",ph:"e.g. 5000 grant received, -1200 bond paid"}
];
// What this business calls its tax. Mirrors taxLabel() inside the component,
// but available to calcCashflow and the export builders, which sit outside it.
// Escapes text before it is concatenated into the generated plan's HTML.
//
// The plan is built as a string and rendered with dangerouslySetInnerHTML, so
// anything unescaped becomes live markup. On its own that is self-inflicted -
// but the app encourages exporting and importing backup files, and import
// accepts any JSON object. A hostile backup with a script payload in bizName,
// opened by someone else, would run on b-plandiy.com and could read their
// access token out of localStorage.
function escHtml(t){
  return String(t==null?"":t)
    .replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")
    .replace(/"/g,"&quot;").replace(/'/g,"&#39;");
}
function taxWordOf(f){return String((f&&f.taxName)||"").trim()||"products/services tax";}
function txLabel(c,w){return c.lfn?c.lfn(w||"products/services tax"):c.l;}
// Selling below book value is a loss, and the line has to say so rather than
// calling a negative figure a gain.
function saleLineLabel(rows){
  var any=false,pos=false,neg=false;
  (rows||[]).forEach(function(r){
    var v=r.gainOnSale||0;
    if(v>0){any=true;pos=true;} else if(v<0){any=true;neg=true;}
  });
  if(!any)return "";
  if(pos&&neg)return "Gain/(loss) on sale of assets";
  return pos?"Gain on sale (depreciation recovered)":"Loss on sale of assets";
}

function shortMonth(m){
  if(!m)return"";
  if(/^Month /.test(m))return m.replace("Month ","M");
  return m.replace(/\s(\d{2})(\d{2})$/,function(_,a,b){return" "+b;});
}

const STORAGE_KEY="bpg_fd";

// Currency symbol used by every figure on screen and in both exports. Held at
// module level because fmt() and friends are pure helpers called from dozens of
// places; threading a parameter through all of them would be far more invasive
// than a single value set once when the plan loads.
var CUR="$";
function setCurrency(sym){ CUR=(sym&&String(sym).trim())||"$"; }
const CURRENCIES=[
  {code:"NZD",sym:"$",label:"New Zealand dollar (NZ$)"},
  {code:"AUD",sym:"$",label:"Australian dollar (A$)"},
  {code:"GBP",sym:"\u00A3",label:"British pound (\u00A3)"},
  {code:"EUR",sym:"\u20AC",label:"Euro (\u20AC)"},
  {code:"USD",sym:"$",label:"US dollar (US$)"},
  {code:"CAD",sym:"$",label:"Canadian dollar (C$)"},
  {code:"ZAR",sym:"R",label:"South African rand (R)"},
  {code:"SGD",sym:"$",label:"Singapore dollar (S$)"},
  {code:"INR",sym:"\u20B9",label:"Indian rupee (\u20B9)"}
];

function fmtDate(v){if(!v)return"Not specified";var parts=v.split("-");var months=["January","February","March","April","May","June","July","August","September","October","November","December"];return parseInt(parts[2])+" "+months[parseInt(parts[1])-1]+" "+parts[0];}
function fmt(n){const v=Math.round(Number(n));return(v<0?"-"+CUR:CUR)+Math.abs(v).toLocaleString();}
// Per-unit figures need the cents. fmt() rounds to whole dollars, so a $5.20
// coffee showed as $5 and a $1.30 cost as $1 - and anything already worked out
// to two places was being rounded away at the point of display.
function fmt2(n){
  const v=Number(n)||0;
  return (v<0?"-"+CUR:CUR)+Math.abs(v).toLocaleString(undefined,{minimumFractionDigits:2,maximumFractionDigits:2});
}
// Strips everything that is not part of a number, while KEEPING a leading
// minus sign.
//
// The old version was replace(/[^0-9.]/g,""), which deleted the sign. Since
// every Other-transactions placeholder invites a negative - "-2000 monthly
// repayment", "-500 drawings", "-15000 vehicle purchase" - and unit growth
// accepts one for a declining forecast, that silently turned every outflow
// into an inflow and every decline into growth.
//
// Thousands separators and currency symbols are dropped, so "$5,000" and
// "5,000" both read as 5000 rather than 0 and 5.
// Every AI reply here lands in a plain textarea and then flows on into the Word
// and Excel exports and the printed plan, none of which render markdown. Models
// return headings, **bold** and bullets whatever the prompt says, so the markup
// comes off once, on arrival, rather than being fought with prompt wording at
// thirteen call sites. Prose is left exactly as written: a price range, a lone
// trailing asterisk and an existing "- " bullet all pass through untouched.
function aiText(data){
  var t=((data&&data.content)||[]).map(function(x){return x.text||"";}).join("");
  t=t.replace(/```[a-z]*\n?/gi,"");                      // fenced code
  t=t.replace(/^[ \t]{0,3}#{1,6}[ \t]+/gm,"");            // headings
  t=t.replace(/^[ \t]{0,3}(?:[-*][ \t]*){3,}$/gm,"");     // horizontal rules
  t=t.replace(/\*\*\*(\S[^*]*?\S|\S)\*\*\*/g,"$1");       // bold italic
  t=t.replace(/\*\*(\S[^*]*?\S|\S)\*\*/g,"$1");           // bold
  t=t.replace(/^[ \t]{0,3}\*[ \t]+/gm,"- ");              // * bullets become -
  t=t.replace(/\*(\S[^*\n]*?\S|\S)\*/g,"$1");             // italic
  t=t.replace(/`([^`\n]+)`/g,"$1");                       // inline code
  t=t.replace(/\[([^\]\n]+)\]\([^)\n]*\)/g,"$1");         // links
  t=t.replace(/\n{3,}/g,"\n\n");
  return t.trim();
}

function cleanNum(str){
  var t=String(str==null?"":str).trim();
  var neg=/^-/.test(t);
  var digits=t.replace(/[^0-9.]/g,"");
  return (neg?"-":"")+digits;
}
// Gross profit as a percentage of sales. Blank when there are no sales, since
// dividing by zero would otherwise show a meaningless or infinite figure.
function gpPct(gp,rev){
  if(!rev)return "";
  return (Math.round(gp/rev*1000)/10).toFixed(1)+"%";
}
// Chart axis labels. Scales to the data instead of always dividing by 1000,
// which made every tick read "$0k" for businesses turning over under $1k a
// month. Keeps the sign, which Math.abs() alone would discard.
function axisFmt(v){
  const a=Math.abs(Number(v)||0);
  const sign=v<0?"-"+CUR:CUR;
  if(a>=1000000)return sign+(a/1000000).toFixed(1).replace(/\.0$/,"")+"m";
  if(a>=10000)return sign+Math.round(a/1000)+"k";
  if(a>=1000)return sign+(a/1000).toFixed(1).replace(/\.0$/,"")+"k";
  return sign+Math.round(a).toLocaleString();
}

function parseMonthly(str,def){
  if(def===undefined)def=0;
  if(!str||str.toLowerCase()==="no"||!str.trim())return Array(12).fill(def);
  const s=str.trim();
  if(s.includes("M")&&s.includes(":")){
    const arr=Array(12).fill(def);
    s.split(",").forEach(part=>{
      const m=part.trim().match(/M(\d+):(-?[0-9.]+)/i);
      if(m){const idx=parseInt(m[1])-1;if(idx>=0&&idx<12)arr[idx]=parseFloat(m[2]);}
    });
    return arr;
  }
  const n=parseFloat(cleanNum(s));
  return Array(12).fill(isNaN(n)?def:n);
}

// One-off amounts can now be spread across the year. A plain figure still
// means month 1, exactly as it always did; a grid writes M1:...,M12:... and
// that is read month by month.
function oneOffSeries(v){
  var s=String(v==null?"":v);
  if(/M\d+\s*:/i.test(s))return parseMonthly(s,0);
  var a=Array(12).fill(0);
  a[0]=needOneOff(s);
  return a;
}
function seriesTotal(a){ return (a||[]).reduce(function(x,y){return x+(y||0);},0); }

// What the equipment is worth at each month end, rather than what it cost.
// assetBase is the cost still being depreciated: buying raises it, selling
// lowers it by what the asset stood at, and depreciation never touches it.
// The written down value is that cost less the depreciation charged so far
// on the assets still held - and because the month of a sale carries a
// NEGATIVE depreciation figure (the charge already made on the asset sold,
// taken back out), a running total of the depreciation row corrects itself
// at a disposal without any separate bookkeeping. Derived here rather than
// carried on the row, so the forecast's own figures are untouched.
function assetNbvSeries(rows){
  var accum=0;
  return (rows||[]).map(function(r){
    accum+=((r.expDetail&&r.expDetail.xDepn)||0);
    return Math.max(0,Math.round((r.assetBase||0)-accum));
  });
}

// One set of output rules for every AI suggestion, so they cannot drift apart
// prompt by prompt. Two faults ran through most of them: markdown headings and
// **bold** landing in fields that go straight into a Word document, and only a
// single prompt in the whole app forbidding an invented citation - in the
// sections a lender is most likely to check.
//
// AI_WRITE_RULES is for the prose fields, and loosens any word count already
// in the prompt: a hard cap either truncates the answer or forces a real
// figure out of it, and how much there is to say depends on the business.
// AI_FIGURE_RULES is for the prompts whose replies are parsed, where the
// layout is load-bearing and must not be relaxed.
var AI_NO_MARKDOWN=
  "- No markdown of any kind: no headings or ## marks, no **bold**, no backticks, no tables. "+
  "Follow exactly the line layout asked for above and nothing fancier - this text goes into a document as you write it.\n";
var AI_NO_FAKE_SOURCE=
  "- Use figures you are confident of, and say plainly when one is an estimate - roughly, in the order of. "+
  "NEVER attach a named source, a report title, a survey or a year to a figure unless you are certain that source "+
  "really says it. An invented citation is far worse than no citation: give the number on its own instead.\n";
var AI_WRITE_RULES="\n\nHOW TO WRITE IT (these override anything above that conflicts):\n"+
  AI_NO_MARKDOWN+
  "- Any length given above is a guide, not a limit. Let the business decide: say more where there is genuinely "+
  "more worth saying, and less where there is not. Never stop mid-sentence, and never leave out something that "+
  "matters in order to hit a word count.\n"+
  AI_NO_FAKE_SOURCE;
var AI_FIGURE_RULES="\n\nALSO:\n"+AI_NO_MARKDOWN+AI_NO_FAKE_SOURCE;

// Extra sales from the Step 4 goals, month by month. One function, used by the
// forecast AND by the read-out in Step 5, so what the screen shows and what the
// cashflow uses cannot drift apart.
//
// Each goal carries its own start month and build length, stored as
// "gi:units:start:build". A goal that does not happen until month 7 cannot sell
// from month 1, and - exactly like the goal COSTS, which have carried a start
// month all along - it then delivers only part of its annual units inside the
// forecast year. Lines written before this (two parts, "gi:units") read as
// start 1, build 1, which is the even spread they have always produced.
function goalSalesRows(f){
  var out=[];
  String((f&&f.goalSalesLines)||"").split("|").filter(Boolean).forEach(function(part){
    var b=part.split(":");
    var gi=parseInt(b[0],10);
    var u=parseFloat(String(b[1]||"").replace(/,/g,""));
    if(isNaN(gi)||isNaN(u)||!u)return;
    var st=parseInt(b[2],10); if(!(st>=1&&st<=12))st=1;
    var bd=parseInt(b[3],10); if(!(bd>=1&&bd<=12))bd=1;
    out.push({gi:gi,units:u,start:st,build:bd});
  });
  return out;
}
// One goal's contribution to month i (0-based): nothing before it starts, then
// climbing to its full monthly rate over the build.
function goalSalesMonthFor(row,i){
  var m=i+1;
  if(m<row.start)return 0;
  return (row.units/12)*Math.min(1,(m-row.start+1)/row.build);
}
// Goal-driven costs by category, month by month. Same contract as
// goalUnitsSeries below: one function serving the forecast AND the Step 5
// panel, so the figure on screen and the figure in the cashflow cannot
// disagree. A cost is a step, not a ramp - it starts in its month and runs at
// full rate from there - so a start month is the only timing it needs, and
// there is no build length on this side.
function goalExpRowsOf(f){
  var out=[];
  String((f&&f.goalExpLines)||"").split("|").filter(Boolean).forEach(function(part){
    var b=part.split(":");
    var id,amt,start;
    if(b.length>=3){ id=(b[1]||"").trim(); amt=parseFloat(b[2]); start=parseInt(b[3],10); }
    else { id=(b[0]||"").trim(); amt=parseFloat(b[1]); start=NaN; }   // older two-part rows
    if(!id||isNaN(amt)||!amt)return;
    if(!(start>=1&&start<=12))start=1;
    out.push({id:id,amt:amt,start:start});
  });
  return out;
}
// The real monthly charge, and the months it runs - not the annual figure
// divided by twelve. A 12,000 salary starting in month 7 is 1,000 a month for
// six months, which is what the forecast charges and what the panel must say.
function goalExpRowMonthly(row){ return (row.amt||0)/12; }
function goalExpRowMonths(row){ return 12-(row.start||1)+1; }
function goalExpSeries(f){
  var out={};
  if(!f||String(f.goalExpApply||"")!=="1")return out;
  goalExpRowsOf(f).forEach(function(r){
    if(!out[r.id])out[r.id]=Array(12).fill(0);
    var per=goalExpRowMonthly(r);
    for(var m=r.start;m<=12;m++)out[r.id][m-1]+=per;
  });
  // Twelve amounts set by hand replace a category outright, but only while its
  // checkbox is ticked - the amounts stay in storage so re-ticking restores them.
  Object.keys(out).forEach(function(id){
    var ov=f["goalExpM_"+id];
    if(String(f["goalExpM_"+id+"_monthly"]||"")==="1"&&ov&&String(ov).indexOf("M")>=0){
      out[id]=parseMonthly(ov,0);
    }
  });
  return out;
}
function goalUnitsSeries(f){
  if(!f||String(f.goalSalesApply||"")!=="1")return Array(12).fill(0);
  // Twelve amounts set by hand win outright, but only while their checkbox is
  // ticked - the amounts stay in storage so re-ticking restores them.
  if(String(f.goalSalesMonthly_monthly||"")==="1"&&f.goalSalesMonthly&&
     String(f.goalSalesMonthly).indexOf("M")>=0){
    return parseMonthly(f.goalSalesMonthly,0);
  }
  var rows=goalSalesRows(f);
  if(rows.length){
    return Array.from({length:12},function(_,i){
      return rows.reduce(function(a,r){return a+goalSalesMonthFor(r,i);},0);
    });
  }
  // Older plans carry only the annual total, with no per-goal breakdown.
  var tot=parseFloat(f.goalSalesTotal)||0;
  return Array(12).fill(tot/12);
}

function parseGrowth(str){
  if(!str||str.toLowerCase()==="no"||!str.trim())return Array(12).fill(0);
  const s=str.trim();
  if(s.includes("M")&&s.includes(":")){
    const arr=Array(12).fill(0);
    s.split(",").forEach(part=>{
      const m=part.trim().match(/M(\d+):(-?[0-9.]+)/i);
      if(m){const idx=parseInt(m[1])-1;if(idx>=0&&idx<12)arr[idx]=parseFloat(m[2]);}
    });
    return arr;
  }
  const n=parseFloat(cleanNum(s));
  return Array(12).fill(isNaN(n)?0:n);
}

// Seasonality shapes, as weights against an average month. They are indexed by
// CALENDAR month (0 = January), not by position in the forecast, because a
// December peak is a December peak whether the forecast starts in April or in
// September. "Quiet start" is the exception and is keyed to the forecast's own
// months, because quiet to begin with means the first months of trading.
// Southern hemisphere: summer is December to February.
var SEAS_SHAPES=[
  {id:"flat",   label:"Flat \u2014 no seasonality",   w:[1,1,1,1,1,1,1,1,1,1,1,1]},
  {id:"summer", label:"Summer peak (Dec\u2013Feb)",    w:[1.35,1.25,1.10,0.95,0.80,0.70,0.65,0.70,0.85,1.00,1.15,1.50]},
  {id:"winter", label:"Winter peak (Jun\u2013Aug)",    w:[0.70,0.70,0.85,1.00,1.15,1.35,1.45,1.35,1.15,0.95,0.75,0.60]},
  {id:"xmas",   label:"Christmas rush, quiet January", w:[0.65,0.85,0.95,0.95,0.95,0.90,0.90,0.95,1.00,1.10,1.40,2.00]},
  {id:"ramp",   label:"Quiet start, then build",       w:[0.35,0.50,0.65,0.80,0.90,1.00,1.10,1.20,1.30,1.40,1.45,1.50], byPosition:true}
];

// Spread a yearly total across twelve months on a set of weights, keeping the
// total intact: a shape changes WHEN the sales happen, not how many there are.
// Rounds down and then hands the spare units to the months that came closest
// to rounding up - the largest remainder method. Rounding each month on its
// own and correcting the drift afterwards looked simpler but could not be
// made safe: a year of 7 units rounds to 1 in all twelve months, and taking
// the 5-unit overshoot off the biggest month left it at -4.
function spreadOnShape(total,weights){
  var sum=(weights||[]).reduce(function(a,w){return a+(w>0?w:0);},0);
  var T=Math.round(total||0);
  if(!sum||T<=0)return Array(12).fill(0);
  var exact=weights.map(function(w){return T*(w>0?w:0)/sum;});
  var out=exact.map(function(v){return Math.floor(v);});
  var left=T-out.reduce(function(a,v){return a+v;},0);
  var order=exact.map(function(v,i){return {i:i,r:v-Math.floor(v)};})
    .sort(function(a,b){return (b.r-a.r)||(a.i-b.i);});
  for(var k=0;k<order.length&&left>0;k++){ out[order[k].i]=out[order[k].i]+1; left--; }
  return out;
}

// Rotate a calendar-month shape onto the forecast's own twelve months.
// startMonth is 1-12; anything else leaves the shape alone, which is the right
// answer while no cashflow start date has been chosen.
function shapeForForecast(weights,byPosition,startMonth){
  if(byPosition||!(startMonth>=1&&startMonth<=12))return (weights||[]).slice();
  return Array.from({length:12},function(_,m){return weights[(startMonth-1+m)%12];});
}

// A startup's sales do not compound - they climb to the level the owner expects
// and then hold there. A compounding growth rate is convex: from 10 units at
// 15% a month the gain is +1.5 in month 2 and +6.1 in month 12, so the biggest
// jumps land at the END of the year and the forecast holds sales artificially
// low through the middle of it. That deepens the cash dip, inflates the funding
// figure, and gives a lender a curve that never levels off.
//   full      sales a month once up to speed
//   months    how many months to get there (1-12)
//   startPct  month 1 as a share of full
//   curve     "steady" for a straight climb, "slow" for an S-curve - slow at
//             first, which is what word of mouth and referrals actually look
//             like - then flat once full sales are reached.
function rampSeries(full,months,startPct,curve){
  var m=Math.max(1,Math.min(12,Math.round(months||6)));
  var st=Math.max(0,Math.min(1,(startPct===undefined||startPct===null?20:startPct)/100));
  return Array.from({length:12},function(_,i){
    var t=(m<=1)?1:Math.min(1,i/(m-1));
    var e=(curve==="slow")?(t*t*(3-2*t)):t;
    return Math.round(full*(st+(1-st)*e));
  });
}

// Repairs plans saved before the monthly grids seeded themselves. A category
// could be left with its grid ticked while the amount was still stored as a
// single flat number - so the twelve boxes rendered blank while the forecast
// carried on using the flat figure, showing a 12-month total with nothing
// visibly entered. Runs on load and on import, and is a no-op once fixed.
function repairMonthGrids(d){
  if(!d||typeof d!=="object")return d;
  var PREFIX={monthlyUnits:"monthlyUnitsM",avgPrice:"avgPriceM",avgCost:"avgCostM",otherRevenue:"otherRevM"};
  var FLAT={monthlyUnits:"month1Units"};
  Object.keys(d).forEach(function(k){
    if(k.length<=8||k.slice(-8)!=="_monthly"||d[k]!=="1")return;
    var key=k.slice(0,-8);
    var pre=PREFIX[key]||(key+"M");
    var flatK=FLAT[key]||key;
    var stored=String(d[key]||"");
    if(stored.indexOf("M")>=0)return;            // already per-month
    var v=parseFloat(String(d[flatK]||"").replace(/[^0-9.-]/g,""));
    if(isNaN(v))return;
    for(var m=1;m<=12;m++)if(!d[pre+m])d[pre+m]=String(v);
    d[key]=Array.from({length:12},function(_,i){return "M"+(i+1)+":"+(d[pre+(i+1)]||v);}).join(",");
  });
  return d;
}

// What the owner typed into the two "how much do you need" boxes, turned into
// money the forecast can use. Both are free text on purpose - "60,000 a year"
// and "$5,000 per month" are how people answer - so the period is read out of
// the words. No period stated means a year, because that is how people quote
// what they need to earn.
function parseNeed(v){
  var s=String(v==null?"":v).toLowerCase().replace(/,/g,"").trim();
  if(!s)return null;
  var m=s.match(/-?\d+(?:\.\d+)?/);
  if(!m)return null;
  var n=parseFloat(m[0]);
  if(!isFinite(n)||n<=0)return null;
  if(/\dk\b|\bk\b/.test(s)&&n<1000)n=n*1000;
  var per="year";
  if(/month|\bpm\b|\bmth\b/.test(s))per="month";
  else if(/week|\bpw\b/.test(s))per="week";
  return {n:n,per:per};
}
function needMonthly(v){
  var p=parseNeed(v); if(!p)return 0;
  if(p.per==="month")return p.n;
  if(p.per==="week")return p.n*52/12;
  return p.n/12;
}
function needOneOff(v){ var p=parseNeed(v); return p?p.n:0; }
// A table repayment: the same amount every month, interest first, so the loan
// is gone at the end of the term. With no rate it is just the principal split.
function levelPayment(principal,ratePct,months){
  if(!(principal>0)||!(months>0))return 0;
  var i=(ratePct||0)/100/12;
  if(i<=0)return Math.round(principal/months);
  return Math.round(principal*i/(1-Math.pow(1+i,-months)));
}
// parseNeed throws away anything at or below nil, which is right for a loan
// or the money an owner needs, but not for a tax balance: that can be a
// refund due. Accountants' brackets count as a negative too.
function parseSigned(v){
  var s=String(v==null?"":v).replace(/,/g,"").trim();
  if(!s)return 0;
  var neg=/^\(.*\)$/.test(s);
  var m=s.match(/-?\d+(?:\.\d+)?/);
  if(!m)return 0;
  var n=parseFloat(m[0]);
  if(!isFinite(n))return 0;
  return neg?-Math.abs(n):n;
}

// How long the money takes to arrive, and to leave. Whole months, because the
// forecast is monthly - "47 days" would promise a precision the model does not
// have. 0 is the old behaviour, so a plan that never answers is unchanged.
// "split" is half now, half next month, for a business with mixed terms.
function lagOf(v){
  var k=String(v||"0");
  if(k==="1")return {now:0,next:1,later:0};
  if(k==="2")return {now:0,next:0,later:1};
  if(k==="split")return {now:0.5,next:0.5,later:0};
  return {now:1,next:0,later:0};
}
// Money from a stream of monthly amounts, as it actually lands in month i.
function cashIn(hist,i,lag){
  var L=lagOf(lag);
  var a=(hist[i]||0)*L.now;
  var b=i>=1?(hist[i-1]||0)*L.next:0;
  var c=i>=2?(hist[i-2]||0)*L.later:0;
  return a+b+c;
}

function calcCashflow(f){
  // cleanNum, not a bare parseFloat: "5,000" read as 5 and "$5,000" as 0,
  // while the Debt field right beside it suggests exactly that format.
  const open=parseFloat(cleanNum(f.openingBalance))||0;
  const unitGrowth=parseGrowth(f.unitGrowth);
  const priceInc=parseGrowth(f.priceInc);
  const costInc=parseGrowth(f.costInc);
  const avgSales=parseMonthly(f.avgSales,0);
  const avgPrice=parseMonthly(f.avgPrice,0);
  const avgCost=parseMonthly(f.avgCost,0);
  const monthNames=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  var startYear=0,startMonth=0;
  if(f.cfStartDate){var parts=f.cfStartDate.split("-");startYear=parseInt(parts[0])||0;startMonth=parseInt(parts[1])||0;}
  function getMonthLabel(i){
    if(!startYear||!startMonth)return"Month "+(i+1);
    var m=(startMonth-1+i)%12;
    var y=startYear+Math.floor((startMonth-1+i)/12);
    return monthNames[m]+" "+y;
  }

  const expArr={};
  expCats.forEach(c=>{expArr[c.id]=parseMonthly(f[c.id],0);});
  const txArr={};
  txCats.forEach(c=>{txArr[c.id]=parseMonthly(f[c.id],0);});
  // A business that is not registered charges no products/services tax, so the
  // rate is ignored rather than applied. The rate itself is left untouched in
  // storage, so ticking the box again restores it.
  //
  // Plans created before this checkbox existed have no taxRegistered value at
  // all. Treating those as "not registered" would silently strip the tax line
  // out of a forecast someone had already built, so an absent flag falls back
  // to the rate: if they entered one, they were registered.
  const taxRegistered = (f.taxRegistered===undefined||f.taxRegistered===null)
    ? (parseFloat(f.taxRate)||0)>0
    : f.taxRegistered==="1";
  const taxRate=taxRegistered?(parseFloat(f.taxRate)||0):0;
  // Case-insensitive, and trimmed. An exact match on "Sales tax" meant a US
  // business that typed "Sales Tax" - or left the name unset, which is the
  // shipped default - was given VAT treatment and input credits it is not
  // entitled to, understating the tax it owes by around 40%.
  const salesTaxMode=/^sales\s*tax$/i.test(String(f.taxName||"").trim());
  // The tax account does not start at nil for a business that is already
  // trading: it starts wherever its last return left it. Entered as the
  // balance owed, with a refund due entered as a negative, and it is the
  // ONLY thing that carries tax across the start of the forecast - opening
  // debtors and creditors are cash, nothing more. The first payment month
  // clears it along with whatever has accrued since.
  let accTax=taxRegistered?parseSigned(f.openGst):0;

  // Extra sales and costs implied by the Step 4 goals. Opt-in, because a user
  // may already have built the growth into the figures they typed. Spread evenly
  // across the 12 months unless they have entered monthly amounts instead.
  // Per-goal start months, a hand-set twelve months, or an older plan's annual
  // total - goalUnitsSeries decides which, in one place, for both the forecast
  // and the Step 5 read-out.
  const goalUnitsArrAll=goalUnitsSeries(f);
  function goalUnitsFor(i){ return goalUnitsArrAll[i]||0; }
  // Goal-driven costs, landed in the real expense categories so the cashflow
  // stays readable, with each row starting in its own month. goalExpSeries
  // decides all of that in one place, shared with the Step 5 panel.
  const goalExpAll=goalExpSeries(f);
  function goalExpFor(catId,i){
    var a=goalExpAll[catId];
    return a?(a[i]||0):0;
  }

  let bal=open;
  const rows=[];
  // What each month earned and spent, kept so a later month can collect it.
  const revHist=[], revProdHist=[], cogsHist=[], expTermHist=[], purchHist=[];
  // Stock held, in months of cover, and what is already on the shelf.
  // Straight line on what is owned: the opening value, plus anything bought
  // and less anything sold, as it happens. Asset transactions are already a
  // monthly series where a purchase is negative and a sale positive, so the
  // base is just the opening value less the running total of that row.
  // An amortising loan: interest is this month's balance times the rate, the
  // rest of the repayment is principal, and the balance falls by it. That is
  // why the interest declines across the year rather than sitting flat.
  // The money needed to start or grow, and what becomes of it. It arrives in
  // month 1 as funding either way; being a loan is what decides whether it is
  // owed back, and what it buys is what decides whether it is still in the
  // bank at the end of the month.
  const capArr=oneOffSeries(f.needCapital);
  const capTotal=seriesTotal(capArr);
  const capSource=String(f.capSource||"own");
  const capLoanArr=capSource==="loan"?capArr.slice()
    :(capSource==="part"?oneOffSeries(f.capLoan):Array(12).fill(0));
  const capLoanAmt=seriesTotal(capLoanArr);
  const capAssetsArr=oneOffSeries(f.capOnAssets);
  const capStockArr=oneOffSeries(f.capOnStock);
  const capOnAssets=seriesTotal(capAssetsArr);
  const capOnStock=seriesTotal(capStockArr);
  const capRate=parseFloat(f.capRate||0)||0;
  const capYears=parseFloat(f.capYears||0)||0;
  // A rate given for the funding loan turns the interest calculation on for a
  // business that had no loan before. One rate serves the whole balance, so an
  // existing loan keeps the rate already set for it.
  const intAutoUser=String(f.intAuto||"")==="1";
  const intAuto=intAutoUser||(capLoanAmt>0&&capRate>0);
  const intRate=intAutoUser?(parseFloat(f.loanRate||0)||0):capRate;

  // Each drawdown is repaid on its own terms, from the month it is taken:
  // borrow in two parts and the repayment steps up when the second part
  // lands, which is what a bank would do.
  const capRepayArr=(function(){
    var out=Array(12).fill(0);
    var months=Math.round(capYears*12);
    if(!(months>0))return out;
    for(var j=0;j<12;j++){
      if(!(capLoanArr[j]>0))continue;
      var pay=levelPayment(capLoanArr[j],intRate,months);
      for(var k=j;k<12&&k-j<months;k++)out[k]+=pay;
    }
    return out;
  })();

  // Selling an asset. Two things are asked when a sale is entered: how much
  // of the opening asset balance was this asset, and how much depreciation
  // had already been charged on it. Cost is the two added together, and that
  // is what decides how the proceeds split:
  //   up to cost      - depreciation recovered, which is profit
  //   above cost      - capital, which is cash and not profit
  // The depreciation charged on it earlier in the forecast is reversed in the
  // month it is sold, and none is charged on it from that month on.
  const saleAlloc=needOneOff(f.saleAlloc);
  const saleAccum=needOneOff(f.saleAccum);
  const saleCost=saleAlloc+saleAccum;
  const saleProceedsAll=(function(){
    var a=txArr["txAsset"]||[],t=0;
    for(var n=0;n<12;n++){ var v=Math.round(a[n]||0); if(v>0)t+=v; }
    return t;
  })();
  let loanBal=needOneOff(f.openLoan);
  const depnAuto=String(f.depnAuto||"")==="1";
  const depnRate=parseFloat(f.depnRate||0)||0;
  let assetBase=needOneOff(f.openAssets);
  const stockMonths=parseFloat(f.stockMonths||0)||0;
  const openStock=needOneOff(f.openStock);
  let stockBal=0;        // set from openStock once it has been parsed
  // Income tax. A rate of zero means it has not been set, and nothing is
  // calculated - better than quietly using a figure the owner never chose.
  // Losses carry forward, so a business that loses before it earns is taxed
  // on the difference and not on the good months alone.
  const incTaxRate=parseFloat(f.incTaxRate||0)||0;
  const incTaxAside=String(f.incTaxAside||"")==="1";
  let lossCarried=0, taxReserve=0;
  // Already earned, or already owed, before month 1 - they settle in month 1.
  // Entered as the amount that will change hands, and that is all they are:
  // the whole figure goes through the bank and none of it is split out as
  // tax. The tax on them was dealt with in a return that was filed before
  // the forecast starts, and whatever that left owing is the opening tax
  // balance above. Splitting these as well would count the same tax twice.
  const openDebtors=needOneOff(f.openDebtors);
  const openCreditors=needOneOff(f.openCreditors);
  let debtorsBal=0, creditorsBal=0;   // set from the opening figures in month 1

  for(let i=0;i<12;i++){
    // Revenue
    const monthlyUnits=parseMonthly(f.monthlyUnits,0);
    const hasMonthlyUnits=f.monthlyUnits&&f.monthlyUnits.includes("M");
    let units=hasMonthlyUnits?monthlyUnits[i]:(parseFloat(cleanNum(f["month1Units"]))||0);
    if(!hasMonthlyUnits&&i>0){
      for(let j=0;j<i;j++) units=units*(1+(unitGrowth[j]||0)/100);
    }
    units=units+goalUnitsFor(i);
    // Rounded once, here, before it is used. Revenue and COGS used to multiply
    // the unrounded figure while the table printed the rounded one, so the
    // Units row times the Avg Price row did not reconcile to the revenue row.
    units=Math.round(units);
    // Price and cost increases compound month on month, exactly as unit growth
    // does, and month 1 carries no uplift. They used to apply their increase
    // once, and to apply it in month 1 - so a 5% rise showed as +5% immediately
    // and then never again, understating month 12 by 39% on a 5% input.
    // A monthly grid supplies its own figure per month, so it is left alone.
    const hasMonthlyPrice=f.avgPrice&&String(f.avgPrice).includes("M");
    const hasMonthlyCost=f.avgCost&&String(f.avgCost).includes("M");
    let price=avgPrice[i]||parseFloat(cleanNum(f.avgPrice))||0;
    if(!hasMonthlyPrice){for(let j=0;j<i;j++) price=price*(1+(priceInc[j]||0)/100);}
    const revProducts=Math.round(units*price);
    const revOther=Math.round(parseMonthly(f.otherRevenue,0)[i]);
    const revenue=revProducts+revOther;
    revHist.push(revenue); revProdHist.push(revProducts);

    // COGS
    let cost=avgCost[i]||parseFloat(cleanNum(f.avgCost))||0;
    if(!hasMonthlyCost){for(let j=0;j<i;j++) cost=cost*(1+(costInc[j]||0)/100);}
    const cogs=Math.round(units*cost);
    cogsHist.push(cogs);

    // Cost of sales is what was SOLD. What leaves the bank is what was BOUGHT,
    // and with stock on the shelf those are different numbers.
    //
    // Holding N months of cover means carrying a stock balance of N times the
    // current run rate, so this tracks the balance itself rather than working
    // the change out from the movement in cost of sales. The difference shows
    // when sales fall, or when a business starts with more stock than its
    // cover calls for: buying nothing can only absorb one month's worth, and
    // deriving the change from cost of sales threw the rest away, so the
    // forecast had the business re-buying stock it was already holding.
    // Carrying the balance runs the surplus down over as many months as it
    // takes, which is what actually happens.
    if(i===0)stockBal=openStock;
    // Stock bought out of the funding is opening stock. It is on the shelf
    // before any of the month's trading, so it goes into the balance first
    // and the cover calculation works back from there: buying it is not a
    // top-up, it is the level the top-up works back to. Cash still leaves
    // for both, which is why purch adds them together.
    const capStockBuy=Math.round(capStockArr[i]||0);
    stockBal=stockBal+capStockBuy;
    // Stock bought out of the funding is a purchase like any other. It lands
    // on the shelf, then sells through, and the cover months decide what gets
    // replaced - exactly as opening stock behaves. It used to set a floor the
    // balance could never fall below, so a business that funded $23,500 of
    // stock and asked for no cover carried $23,500 for twelve months while
    // selling $25,000 a month out of it. The forecast is the holding policy,
    // and the funding only decides what is on hand at the start of it.
    const target=Math.round(stockMonths*cogs);
    const topUp=Math.max(0,target-stockBal+cogs);
    const purch=topUp+capStockBuy;
    stockBal=Math.max(0,stockBal-cogs+topUp);
    purchHist.push(purch);

    const grossProfit=revenue-cogs;

    // Expenses
    const expDetail={};
    let totalExpenses=0;
    // Assets bought this month start depreciating this month; assets sold
    // stop. Done before the expense loop so the figure is current.
    // Equipment bought out of the funding is an asset transaction like any
    // other, so it rides in that row: the cash goes out, and the asset base
    // it leaves behind starts depreciating the same month.
    // A sale and a purchase in the same month are two separate events. The
    // cash can be netted - one figure in and one out of the same bank account
    // - but the books cannot: the asset sold has to come off at its own
    // written down value, worked out against what that sale actually fetched.
    // Netting first made a $16,311 sale with $5,500 of funded equipment look
    // like a $10,811 sale, so only two thirds of the asset left the books, the
    // gain was wrong, and the equipment never arrived on the balance sheet.
    const assetTx=Math.round((txArr["txAsset"]||[])[i]||0);
    const assetSale=Math.max(0,assetTx);
    const assetBuy=Math.max(0,-assetTx)+Math.round(capAssetsArr[i]||0);
    // Equipment bought - entered directly or bought out of the funding - lands
    // on the books first, so a sale in the same month can go against it. A
    // business that buys a van in April and sells the old one in April is
    // doing something perfectly ordinary.
    const assetBaseOpen=assetBase;
    if(assetBuy>0)assetBase=assetBase+assetBuy;
    // Nothing can be sold that is not owned, and now that this month's
    // purchases are on the books, "owned" includes them. Only a sale with
    // nothing behind it at all is left out of the forecast.
    const assetAvail=assetBase;
    const assetOverSell=(assetSale>0&&assetAvail<=0)?assetSale:0;
    const assetSold=assetSale-assetOverSell;
    // A sale that only stands up because of equipment bought this month is
    // worth saying out loud: the figures entered for it describe an asset the
    // business owned before the forecast began, so one or the other is likely
    // to be wrong. It goes through either way - this only raises a flag.
    const assetSoldOnNew=(assetSold>0&&assetBaseOpen<=0&&assetBuy>0)?assetSold:0;
    const assetFlow=assetSold-assetBuy;
    // A sale takes the asset off the books at what it was worth there, not at
    // what it fetched. Several sales in a year share the figures entered, in
    // proportion to what each one brought in.
    let gainOnSale=0, depnReversal=0;
    if(assetSold>0&&saleProceedsAll>0){
      const share=assetSold/saleProceedsAll;
      const allocHere=Math.min(assetBase,Math.round(saleAlloc*share));
      const costHere=Math.round(saleCost*share);
      // Proceeds up to cost recover the depreciation already charged, and
      // that is profit. Anything above cost is capital, so it stays in the
      // cash rows and never reaches the profit statement.
      gainOnSale=Math.round(Math.min(assetSold,costHere)-allocHere);
      // What this forecast has already charged on it comes back in the month
      // of the sale, and nothing more is charged on it after that.
      if(depnAuto)depnReversal=Math.round(i*allocHere*depnRate/100/12);
      assetBase=Math.max(0,assetBase-allocHere);
    }
    const autoDepn=depnAuto?Math.round(Math.max(0,assetBase*depnRate/100/12)-depnReversal):null;

    // Loan movements this month: a drawdown is positive, a repayment negative.
    const userLoan=Math.round((txArr["txLoan"]||[])[i]||0);
    // Funding taken as a loan is owed from the month it arrives. The cash is
    // already in the bank through the funding row, so only the balance moves.
    if(capLoanArr[i]>0)loanBal+=capLoanArr[i];
    if(userLoan>0)loanBal+=userLoan;                       // money borrowed
    const autoInt=intAuto?Math.max(0,Math.round(loanBal*intRate/100/12)):null;
    // Nothing can be repaid that is not owed. Without this a repayment typed
    // against a loan that does not exist took the money out of the bank and
    // left nothing behind - the forecast simply lost it.
    const owedNow=Math.max(0,Math.round(loanBal+(autoInt||0)));
    const capRepayNow=Math.min(capRepayArr[i]||0,owedNow);
    const userRepayWanted=userLoan<0?-userLoan:0;
    const userRepayTaken=Math.min(userRepayWanted,Math.max(0,owedNow-capRepayNow));
    const loanOverRepay=userRepayWanted-userRepayTaken;
    // The worked-out repayment rides in the loan row beside anything typed
    // there, so there is one line for the loan rather than two.
    const loanFlow=(userLoan>0?userLoan:-userRepayTaken)-capRepayNow;
    const repaid=userRepayTaken+capRepayNow;
    if(repaid>0){
      // The repayment covers the interest first; whatever is left reduces what
      // is owed. A repayment smaller than the interest pays off no principal.
      const principal=Math.max(0,repaid-(autoInt||0));
      loanBal=Math.max(0,loanBal-principal);
    }

    expCats.forEach(c=>{
      const v=(c.id==="xDepn"&&autoDepn!==null) ? autoDepn
        : (c.id==="xInterest"&&autoInt!==null) ? autoInt
        : Math.round(expArr[c.id][i]+goalExpFor(c.id,i));
      expDetail[c.id]=v;
      totalExpenses+=v;
    });

    // The gain sits below the trading lines: it is not revenue, and it is not
    // a cost. Profit carries it, and so does the income tax worked out on it.
    const netProfit=grossProfit-totalExpenses+gainOnSale;
    // Taxable profit for the month, after any loss brought forward. A loss
    // adds to what is carried and is charged nothing.
    let taxableNow=netProfit-lossCarried;
    if(taxableNow<0){ lossCarried=-taxableNow; taxableNow=0; }
    else { lossCarried=0; }
    const incomeTax=Math.round(taxableNow*incTaxRate/100);
    const profitAfterTax=netProfit-incomeTax;

    // People are paid when they work, whatever the supplier terms say, so Team
    // and Contractors never go on terms. Everything else can, if asked.
    // Depreciation is an expense that is never paid to anybody, so it reduces
    // profit and nothing else. Taking it out here keeps it out of the bank
    // balance, out of the supplier terms and out of the tax credit at once.
    const depn=(expDetail["xDepn"]||0);
    // The interest has already left the bank inside the loan repayment, so it
    // comes out of the cash side here or it would be paid twice.
    const interest=(expDetail["xInterest"]||0);
    const expCash=totalExpenses-depn-interest;
    const expNowAlways=(expDetail["xTeam"]||0)+(expDetail["xCon"]||0);
    const expOnTerms=String(f.payLagExp||"")==="1";
    const expTermable=expCash-expNowAlways;
    expTermHist.push(expOnTerms?expTermable:0);
    const expPaidNow=expOnTerms?expNowAlways:expCash;
    const expPaidLagged=expOnTerms?cashIn(expTermHist,i,f.payLag):0;

    // Two tax systems, which behave differently enough to need different sums.
    //
    // VAT-style (GST, VAT, HST) is charged on the value the business adds, and
    // tax paid on inputs is reclaimed. Approximated as net profit plus wages,
    // since wages carry no input credit.
    //
    // US sales tax is charged on the sale itself. There are no input credits,
    // and the money is collected on the state's behalf rather than ever being
    // the business's own. So it is a straight percentage of sales, and applying
    // the margin-based formula would understate it heavily.
    //
    // Only sales of products and services are counted - grants, interest and
    // rental income in "other revenue" are not taxable sales.
    // Only wages are added back. Employees do not charge tax on their labour,
    // so there is nothing to reclaim on it. Contractors normally are registered
    // and do charge it, so that tax is reclaimable and their cost is already
    // accounted for in net profit - adding it back would tax it twice.
    const teamExp=(expDetail["xTeam"]||0);
    // The two sides are computed separately now, so each can have its own row.
    // Sales tax takes no credit on inputs, so its credit side is nil.
    //
    // The sales side is revProducts, not revenue: grants, interest and rental
    // income in "other revenue" are not taxable sales. Basing it on net profit,
    // as this did, quietly taxed them.
    // On a payments basis the return follows the money, so the lag moves the
    // tax with it. On an invoice basis it is due when the invoice is raised,
    // whatever the customer does. Most New Zealand businesses under $2m may
    // choose payments, so the choice is asked rather than assumed.
    const onPayments=String(f.gstBasis||"payments")!=="invoice";
    const taxSalesBase=onPayments?cashIn(revProdHist,i,f.recvLag):revProducts;
    // The credit arises on the purchase, not on the sale - so with stock held
    // it is claimed before the goods are sold, on either basis.
    const taxCogsBase =onPayments?cashIn(purchHist,i,f.payLag):purch;
    // On a payments basis the credit is claimed when the supplier is paid, so
    // it follows the same terms. Wages carry no credit either way.
    const taxExpBase=onPayments?(expPaidNow+expPaidLagged-teamExp):(expCash-teamExp);
    const taxOnSales=Math.round(taxSalesBase*taxRate/100);
    const taxOnInputs=salesTaxMode?0:Math.round((taxCogsBase+taxExpBase)*taxRate/100);
    // Those two are the RETURN, and they follow the basis. What reaches the
    // bank is a different question and always follows the money: a customer
    // on 30-day terms hands over the tax with the invoice when they pay it,
    // not when it was raised. On an invoice basis the two differ, and using
    // the return figure for the bank put the tax in a month before the sale
    // it belonged to was collected.
    //
    // Opening debtors and creditors are entered as the amount that changes
    // hands and carry no tax of their own here - the tax on them is already
    // inside the opening tax balance.
    const taxCashSales=Math.round(cashIn(revProdHist,i,f.recvLag)*taxRate/100);
    const taxCashInputs=salesTaxMode?0:Math.round(
      (cashIn(purchHist,i,f.payLag)+expPaidNow+expPaidLagged-teamExp)*taxRate/100);
    // Netted from the two rounded components, so the three rows always foot.
    const monthTax=taxOnSales-taxOnInputs;
    const isTaxPayMonth=!!f["taxPayM"+(i+1)]||!Array.from({length:12},function(_,n){return f["taxPayM"+(n+1)];}).some(Boolean);
    const calcTax=isTaxPayMonth?accTax:0;
    if(isTaxPayMonth)accTax=0;
    accTax+=monthTax;

    // Other transactions
    const txDetail={};
    let otherTx=0;
    txCats.forEach(c=>{
      let v;
      // Convention throughout: money in is positive, money out is negative.
      if(c.id==="txTaxColl"){
        // Charged to customers on top of the tax-exclusive prices entered, and
        // reaching the bank when they pay, not when they are invoiced.
        v=taxCashSales;
      } else if(c.id==="txTaxCred"){
        // Paid to suppliers on top of the tax-exclusive costs entered, leaving
        // the bank when they are paid, and reclaimed through the return.
        v=-taxCashInputs;
      } else if(c.id==="txNeedCap"){
        // What they said they need to start or grow, treated as funding put
        // in at the start. Month one only - it is capital, not income.
        v=Math.round(capArr[i]||0);
      } else if(c.id==="txLoan"){
        v=loanFlow;
      } else if(c.id==="txAsset"){
        v=assetFlow;
      } else if(c.id==="txTaxAside"){
        // Not a payment - the money has not gone to anyone. It is moved out
        // of the balance so the figure on screen is what the business can
        // actually spend, and it is shown as a reserve of its own below.
        v=incTaxAside?-incomeTax:0;
      } else if(c.id==="txDraw"){
        // What they said they need to earn, taken out every month. Drawings
        // are not an expense, so they never touch profit - this is the only
        // place in the forecast they appear, and the reason a plan that
        // looks profitable can still run the account dry.
        v=-Math.round(needMonthly(f.needIncome));
      } else if(c.id==="txTax"){
        // The net remittance, in the payment months only. Always auto-
        // calculated from the Tax rate - not user editable.
        v=-calcTax;
      } else {
        v=Math.round(txArr[c.id][i]);
      }
      txDetail[c.id]=v;
      otherTx+=v;
    });

    // Accrual to cash. Profit above is unchanged - that is the P&L - and only
    // what reaches or leaves the bank is shifted by the terms.
    //
    // Opening debtors and creditors settle in month 1: money already earned or
    // already owed before the forecast starts.
    // Running costs (rent, wages, insurance) are not lagged - the supplier
    // terms question is about what you buy to sell, which is cost of sales.
    const collectedProd=cashIn(revProdHist,i,f.recvLag);
    const paidSuppliers=cashIn(purchHist,i,f.payLag);
    const cashSales=Math.round(collectedProd+revOther+(i===0?openDebtors:0));
    const cashCogs =Math.round(paidSuppliers+(i===0?openCreditors:0));
    // What is still owed each way at the end of the month. Other income is
    // not invoiced, so it never sits in debtors.
    if(i===0){ debtorsBal=openDebtors; creditorsBal=openCreditors; }
    debtorsBal=Math.max(0,Math.round(debtorsBal+revProducts-collectedProd-(i===0?openDebtors:0)));
    creditorsBal=Math.max(0,Math.round(creditorsBal+purch-paidSuppliers-(i===0?openCreditors:0)));
    const netCashflow=Math.round(cashSales-cashCogs-expPaidNow-expPaidLagged)+otherTx;
    const openBal=bal;
    bal=bal+netCashflow;

    if(incTaxAside)taxReserve+=incomeTax;
    rows.push({
      month:getMonthLabel(i),
      units:units,
      avgPrice:Math.round(price*100)/100,
      avgCost:Math.round(cost*100)/100,
      revenue,revProducts,revOther,
      cogs,grossProfit,
      expDetail,totalExpenses,
      netProfit,
      // Profit to cash, line by line. Each is the amount to ADD to profit:
      //   depreciation      an expense nobody was paid, so add it back
      //   rcDebtors         sales made but not yet collected (negative), or
      //                     earlier sales collected now (positive)
      //   rcStockCred       cost of sales less what was actually bought and
      //                     paid for - stock movement and supplier terms
      //   rcExpTiming       running costs incurred less those actually paid
      // netProfit + these four = cash from trading, and + otherTx = the bank.
      depreciation:depn,
      interestNonCash:interest,
      loanBalance:Math.round(loanBal),
      // What was typed as a repayment but had no loan behind it, and what
      // was typed as a sale with nothing on the books to sell.
      loanOverRepay:Math.round(loanOverRepay),
      assetOverSell:Math.round(assetOverSell),
      // What the sale actually fetched, before any purchase in the same month
      // is netted against it for cash. The gain is worked out on this, not on
      // the net figure that reaches the bank.
      assetSold:Math.round(assetSold),
      // What there was to sell this month: what the business already held,
      // plus anything bought this month. That is the figure the decision to
      // leave a sale out is made on, so it is the one to check it against.
      assetAvail:Math.round(assetAvail),
      // A sale that only stands up because of equipment bought this month.
      assetSoldOnNew:Math.round(assetSoldOnNew),
      // What was bought this month, funded equipment included. Paired with
      // assetSold so anything describing the year can say what was bought and
      // what was sold without unpicking the netted cash row.
      assetBought:Math.round(assetBuy),
      assetBase:Math.round(assetBase),
      debtorsBal:debtorsBal, creditorsBal:creditorsBal, stockBal:stockBal,
      incomeTax:incomeTax, profitAfterTax:profitAfterTax,
      lossCarried:Math.round(lossCarried), taxReserve:Math.round(taxReserve),
      // What the tax account stands at once this month's return and any
      // payment are in: positive is owed, negative is a refund due.
      taxBal:Math.round(accTax),
      rcDebtors:Math.round(cashSales-revenue),
      rcStockCred:Math.round(cogs-cashCogs),
      rcExpTiming:Math.round(expCash-expPaidNow-expPaidLagged),
      // Profit carries the gain; the money for it came in through Asset
      // transactions, so it comes back out on the way to cash from trading.
      rcGainSale:-Math.round(gainOnSale),
      gainOnSale:Math.round(gainOnSale),
      depnReversal:Math.round(depnReversal),
      cashFromTrading:Math.round(cashSales-cashCogs-expPaidNow-expPaidLagged),
      // The arithmetic behind the four reconciliation rows, carried so the
      // table can show its working when someone asks where a figure came
      // from. Nothing in the forecast reads these - they are the sums
      // themselves, kept so they can be shown rather than re-derived.
      cashSales:Math.round(cashSales),
      cashCogs:Math.round(cashCogs),
      expCash:Math.round(expCash),
      expPaid:Math.round(expPaidNow+expPaidLagged),
      txDetail,otherTx,
      netCashflow,
      openingBalance:openBal,
      closingBalance:bal,
      // Carried on the row so CfTable and the exports can label the tax lines
      // without being handed the whole form object. The rate, the mode and the
      // payment-month flag ride along so What If can recompute the tax rather
      // than inheriting the baseline's.
      taxWord:taxWordOf(f),taxRate:taxRate,salesTaxMode:salesTaxMode,isTaxPayMonth:isTaxPayMonth
    });
  }
  return rows;
}

// A door for the automated checks. test-invariants.py builds hundreds of
// plans and calls this directly rather than driving the whole screen for each
// one, so the properties are tested against the real engine. It exposes
// nothing a visitor could not already read off the forecast table.
if(typeof window!=="undefined")window.__bpdCalc=calcCashflow;

// Where a reconciliation figure came from, in the reader's own numbers.
// A definition tells someone what a row means; this tells them how THEIR
// figure was arrived at, which is checkable against the rows above it and
// teaches the idea on the way past. Returns lines, or null for rows whose
// label already says everything.
function explainCell(r,k,money){
  var m=function(v){return money(Math.abs(Math.round(v)));};
  var mo=r.month;
  if(k==="rcStockCred"){
    var paid=r.cashCogs||0, charged=r.cogs||0, d=charged-paid;
    return [ "You paid "+m(paid)+" for stock and supplies in "+mo+".",
             "Cost of sales charged against profit was "+m(charged)+".",
             d<0 ? "So "+m(d)+" more left the bank than profit was charged - it is stock on the shelf, or suppliers paid early."
                 : "So "+m(d)+" less left the bank than profit was charged - stock sold out of what you already held, or suppliers not yet paid." ];
  }
  if(k==="rcDebtors"){
    var inv=r.revenue||0, got=r.cashSales||0, e=got-inv;
    return [ "You invoiced "+m(inv)+" in "+mo+".",
             "You collected "+m(got)+".",
             e<0 ? "So "+m(e)+" of it is still owed to you and has not reached the bank."
                 : "So "+m(e)+" more came in than you invoiced - earlier sales being collected now." ];
  }
  if(k==="rcExpTiming"){
    var inc=r.expCash||0, pd=r.expPaid||0, g=inc-pd;
    return [ "Running costs charged against profit in "+mo+": "+m(inc)+".",
             "Actually paid: "+m(pd)+".",
             g>0 ? "So "+m(g)+" is incurred but not yet paid." : "So "+m(g)+" of earlier costs was paid this month." ];
  }
  if(k==="depreciation"){
    return [ "Depreciation of "+m(r.depreciation||0)+" was charged against profit in "+mo+".",
             "Nobody was paid it - it is the drop in what your equipment is worth.",
             "So it is added back on the way to cash." ];
  }
  if(k==="interestNonCash"){
    return [ "Interest of "+m(r.interestNonCash||0)+" was charged against profit in "+mo+".",
             "The money for it already left in your loan repayment, which sits in Loans below.",
             "Adding it back here stops it being counted twice." ];
  }
  if(k==="rcGainSale"){
    var g2=r.gainOnSale||0;
    return [ (g2>=0?"A gain of ":"A loss of ")+m(g2)+" on the sale went through profit in "+mo+".",
             "The money itself came in through Asset transactions below.",
             "So it comes back out here, or the sale would be counted twice." ];
  }
  if(k==="incomeTax"){
    return [ "Estimated at "+(r.taxRate||0)+"% of taxable profit.",
             "An estimate only - the real liability depends on your whole tax position." ];
  }
  return null;
}

// The whole reconciliation in one sentence, in the reader's own figures.
// Profit and the bank movement are different numbers and people assume one
// is wrong; naming the gap and what makes it up settles that before they
// start reading rows.
function profitToCashLine(rows,brief){
  if(!rows||!rows.length)return null;
  var sum=function(k){return rows.reduce(function(a,r){return a+(r[k]||0);},0);};
  var profit=sum("netProfit");
  var cash=rows[rows.length-1].closingBalance-rows[0].openingBalance;
  var gap=cash-profit;
  if(Math.abs(gap)<1)return null;
  var bits=[];
  var depn=sum("depreciation"), intr=sum("interestNonCash");
  var nonCash=depn+intr;
  if(nonCash)bits.push(fmt(nonCash)+" of depreciation and interest that is not money leaving");
  var stock=sum("rcStockCred"), debt=sum("rcDebtors"), expT=sum("rcExpTiming");
  if(stock)bits.push(fmt(Math.abs(stock))+(stock<0?" tied up in stock and suppliers":" freed up from stock and suppliers"));
  if(debt)bits.push(fmt(Math.abs(debt))+(debt<0?" still owed to you":" collected from earlier sales"));
  if(expT)bits.push(fmt(Math.abs(expT))+(expT>0?" of costs not yet paid":" of earlier costs paid"));
  var other=sum("otherTx");
  if(Math.abs(other)>=1)bits.push(fmt(Math.abs(other))+(other<0?" out through loans, assets and tax":" in through loans, assets and tax"));
  if(!bits.length)return null;
  var last=bits.pop();
  var head="Profit for the year is "+fmt(profit)+", but the bank "+(cash<0?"falls":"rises")+" by "+fmt(Math.abs(cash))+".";
  // Two lengths for two places. Above the table the rows themselves are the
  // explanation, so the line only has to point at them; under the chart there
  // is room, and accounting for the gap is the chart's whole subject.
  if(brief)return head+" The rows below account for the difference.";
  return head+" The difference is "+(bits.length?bits.join(", ")+" and "+last:last)+".";
}

function CfTable({rows}){
  // Which figure the reader has asked about: {k:row key, i:month index}.
  // Declared before the early return so the hook order never changes.
  var pickState=useState(null);var pick=pickState[0];var setPick=pickState[1];
  if(!rows||!rows.length)return <div/>;
  function totals(key){return rows.reduce(function(s,r){return s+(r[key]||0);},0);}
  const expTotals={};
  expCats.forEach(c=>{expTotals[c.id]=rows.reduce((s,r)=>s+(r.expDetail&&r.expDetail[c.id]||0),0);});
  const txTotals={};
  txCats.forEach(c=>{txTotals[c.id]=rows.reduce((s,r)=>s+(r.txDetail&&r.txDetail[c.id]||0),0);});

  const th={padding:"9px 8px",textAlign:"right",borderBottom:"2px solid #E3E8F0",fontWeight:600,fontSize:11,background:"#FCFCFA",whiteSpace:"nowrap",color:"#5A6C7E"};
  const thF={...th,textAlign:"left"};
  const td={padding:"6px 8px",textAlign:"right",borderBottom:"1px solid #FCFCFA",fontSize:13,fontVariantNumeric:"tabular-nums",whiteSpace:"nowrap"};
  const tdF={...td,textAlign:"left",color:"#5A6C7E"};
  const tot={...td,fontWeight:600,background:"#FCFCFA"};
  const totF={...tot,textAlign:"left"};
  const totB={borderLeft:"2px solid #E3E8F0"};
  const hdr={...td,background:"#EAF0F9",color:GREEN_DARK,fontWeight:600,fontSize:11,textTransform:"uppercase",letterSpacing:"0.05em",textAlign:"left"};
  const hlG={...td,background:GREEN_DARK,color:"#fff",fontWeight:700};
  const hlR={...td,background:RED,color:"#fff",fontWeight:700};
  const hlGF={...hlG,textAlign:"left"};
  const hlRF={...hlR,textAlign:"left"};
  const gpTotal=totals("grossProfit");

  const wrapStyle={overflowX:"auto"};
  const wrapA11y={tabIndex:0,role:"region","aria-label":"12-month cashflow forecast"};
  const tblStyle={width:"100%",borderCollapse:"collapse",fontSize:13};

  var cftable=(
    <div style={wrapStyle} {...wrapA11y}>
      <table style={tblStyle}>
        <caption style={{captionSide:"top",textAlign:"left",fontSize:12,color:"#5A6C7E",paddingBottom:8}}>
          12-month cashflow forecast. Scroll sideways to see every month.
        </caption>
        <thead>
          <tr>
            <th scope="col" style={thF}>Item</th>
            {rows.map(function(r){return <th scope="col" key={r.month} style={th}>{r.month.replace("Month ","M")}</th>;})}
            <th scope="col" style={Object.assign({},th,totB)}>Total</th>
          </tr>
        </thead>
        <tbody>
          <tr><td style={hdr} colSpan={rows.length+2}>Key Drivers</td></tr>
          <tr><td style={tdF}>Units sold</td>{rows.map(function(r){return <td key={r.month} style={td}>{(r.units||0).toLocaleString()}</td>;})}<td style={Object.assign({},tot,totB)}>{totals("units").toLocaleString()}</td></tr>
          <tr><td style={tdF}>Average price ($)</td>{rows.map(function(r){return <td key={r.month} style={td}>{fmt2(r.avgPrice||0)}</td>;})}<td style={Object.assign({},tot,totB)}></td></tr>
          <tr><td style={tdF}>Average cost ($)</td>{rows.map(function(r){return <td key={r.month} style={td}>{fmt2(r.avgCost||0)}</td>;})}<td style={Object.assign({},tot,totB)}></td></tr>
          <tr><td style={hdr} colSpan={rows.length+2}>Revenue</td></tr>
          <tr><td style={tdF}>Products/services</td>{rows.map(function(r){return <td key={r.month} style={td}>{fmt(r.revProducts||0)}</td>;})}<td style={Object.assign({},tot,totB)}>{fmt(totals("revProducts"))}</td></tr>
          <tr><td style={tdF}>Other revenue</td>{rows.map(function(r){return <td key={r.month} style={td}>{fmt(r.revOther||0)}</td>;})}<td style={Object.assign({},tot,totB)}>{fmt(totals("revOther"))}</td></tr>
          <tr><td style={totF}>Total Revenue</td>{rows.map(function(r){return <td key={r.month} style={tot}>{fmt(r.revenue)}</td>;})}<td style={Object.assign({},tot,totB)}>{fmt(totals("revenue"))}</td></tr>
          <tr><td style={hdr} colSpan={rows.length+2}>Cost of Sales</td></tr>
          <tr><td style={totF}>Total Cost of Sales</td>{rows.map(function(r){return <td key={r.month} style={tot}>{fmt(r.cogs)}</td>;})}<td style={Object.assign({},tot,totB)}>{fmt(totals("cogs"))}</td></tr>
          <tr>
            <td style={gpTotal<0?hlRF:hlGF}>Gross Profit</td>
            {rows.map(function(r){return <td key={r.month} style={r.grossProfit<0?hlR:hlG}>{fmt(r.grossProfit)}</td>;})}
            <td style={Object.assign({},gpTotal<0?hlR:hlG,totB)}>{fmt(gpTotal)}</td>
          </tr>
          <tr>
            <td style={tdF}>Gross Profit %</td>
            {rows.map(function(r){return <td key={r.month} style={td}>{gpPct(r.grossProfit,r.revenue)}</td>;})}
            <td style={Object.assign({},tot,totB)}>{gpPct(gpTotal,totals("revenue"))}</td>
          </tr>
          <tr><td style={hdr} colSpan={rows.length+2}>Expenses</td></tr>
          {expCats.map(function(cat){return (<tr key={cat.id}><td style={tdF}>{cat.l}</td>{rows.map(function(r){return <td key={r.month} style={td}>{fmt(r.expDetail&&r.expDetail[cat.id]||0)}</td>;})}<td style={Object.assign({},tot,totB)}>{fmt(expTotals[cat.id])}</td></tr>);})}
          <tr><td style={totF}>Total Expenses</td>{rows.map(function(r){return <td key={r.month} style={tot}>{fmt(r.totalExpenses)}</td>;})}<td style={Object.assign({},tot,totB)}>{fmt(totals("totalExpenses"))}</td></tr>
          {rows.some(function(r){return (r.gainOnSale||0)!==0;})&&(
            <tr><td style={tdF}>{saleLineLabel(rows)}</td>
              {rows.map(function(r){return <td key={r.month} style={td}>{fmt(r.gainOnSale||0)}</td>;})}
              <td style={Object.assign({},tot,totB)}>{fmt(totals("gainOnSale"))}</td></tr>
          )}
          <tr><td style={hdr} colSpan={rows.length+2}>Net Profit</td></tr>
          <tr>
            <td style={totals("netProfit")<0?hlRF:hlGF}>Net Profit/(Loss)</td>
            {rows.map(function(r){return <td key={r.month} style={r.netProfit<0?hlR:hlG}>{fmt(r.netProfit)}</td>;})}
            <td style={Object.assign({},totals("netProfit")<0?hlR:hlG,totB)}>{fmt(totals("netProfit"))}</td>
          </tr>
          {rows.some(function(r){return (r.incomeTax||0)!==0;})&&(<>
            <tr><td style={tdF}>Income tax (estimated)</td>
              {rows.map(function(r){return <td key={r.month} style={td}>{fmt(-(r.incomeTax||0))}</td>;})}
              <td style={Object.assign({},td,totB)}>{fmt(-totals("incomeTax"))}</td></tr>
            <tr>
              <td style={totals("profitAfterTax")<0?hlRF:hlGF}>Profit after tax</td>
              {rows.map(function(r){return <td key={r.month} style={r.profitAfterTax<0?hlR:hlG}>{fmt(r.profitAfterTax)}</td>;})}
              <td style={Object.assign({},totals("profitAfterTax")<0?hlR:hlG,totB)}>{fmt(totals("profitAfterTax"))}</td>
            </tr>
          </>)}
          {/* Profit to cash. Without these four the table simply does not add
              up any more: profit is accrual and the bank movement is cash, and
              depreciation, stock, debtors and supplier terms all sit between
              them. Each row appears only when it is doing something, so a
              plan that answers none of those questions looks exactly as it
              always did. */}
          {(function(){
            var recon=[
              {k:"depreciation",l:"Add back depreciation (not paid to anyone)"},
              {k:"rcGainSale",  l:"Take out the gain or loss on sale (the money is in Asset transactions)"},
              {k:"interestNonCash",l:"Add back interest (already in your loan repayment)"},
              {k:"rcDebtors",   l:"Timing: sales not yet collected"},
              {k:"rcStockCred", l:"Timing: stock bought and suppliers paid"},
              {k:"rcExpTiming", l:"Timing: running costs not yet paid"}
            ].filter(function(x){return rows.some(function(r){return (r[x.k]||0)!==0;});});
            if(!recon.length)return null;
            return (<>
              {/* Same qualifier as the Word and Excel versions. The bridge runs
                  from Net Profit, but with income tax shown it is "Profit after
                  tax" that sits directly above, and the three views must not
                  label the same section differently. */}
              <tr><td style={hdr} colSpan={rows.length+2}>
                {rows.some(function(r){return (r.incomeTax||0)!==0;})
                  ?"Profit to Cash (starting from Net Profit, before income tax)"
                  :"Profit to Cash"}
              </td></tr>
              {/* An interaction nobody can see is an interaction nobody uses.
                  The underlined figures below are clickable; this is the line
                  that says so, because a cursor change and a tooltip are not
                  discoverable on a table full of numbers. */}
              <tr><td colSpan={rows.length+2} style={{padding:"7px 8px 9px",fontSize:12.5,
                color:"#5A6C7E",borderBottom:"1px solid #FCFCFA"}}>
                Click any underlined figure to see how it was worked out.
              </td></tr>
              {recon.map(function(x){
                var open=!!(pick&&pick.k===x.k);
                var lines=open?explainCell(rows[pick.i],x.k,fmt):null;
                return (<React.Fragment key={x.k}>
                  <tr>
                    <td style={tdF}>{x.l}</td>
                    {rows.map(function(r,ri){
                      var on=open&&pick.i===ri;
                      return <td key={r.month} role="button" tabIndex={0}
                        title="Where did this come from?"
                        onClick={function(){setPick(on?null:{k:x.k,i:ri});}}
                        onKeyDown={function(e){if(e.key==="Enter"||e.key===" "){e.preventDefault();setPick(on?null:{k:x.k,i:ri});}}}
                        style={Object.assign({},td,{cursor:"pointer",background:on?"#FBF6EA":undefined,
                          boxShadow:on?"inset 0 0 0 1.5px #D0B16F":undefined,
                          textDecoration:"underline",textDecorationStyle:"dotted",
                          textDecorationColor:"#D0B16F",textUnderlineOffset:3})}>{fmt(r[x.k]||0)}</td>;
                    })}
                    <td style={Object.assign({},tot,totB)}>{fmt(totals(x.k))}</td>
                  </tr>
                  {!!lines&&(<tr>
                    <td colSpan={rows.length+2} style={{padding:"10px 14px 13px",background:"#FFFDF7",
                      borderBottom:"1px solid #E3E8F0",borderLeft:"3px solid #D0B16F"}}>
                      <div style={{fontSize:13.5,lineHeight:1.6,color:"#29384A",maxWidth:760}}>
                        {lines.map(function(t,n){return <div key={n} style={{marginTop:n?4:0}}>{t}</div>;})}
                      </div>
                      <button type="button" onClick={function(){setPick(null);}}
                        style={{marginTop:7,background:"none",border:"none",padding:0,cursor:"pointer",
                          fontFamily:"inherit",fontSize:12.5,color:"#5A6C7E",textDecoration:"underline"}}>Hide</button>
                    </td>
                  </tr>)}
                </React.Fragment>);
              })}
              <tr>
                <td style={totF}>Cash from trading</td>
                {rows.map(function(r){return <td key={r.month} style={tot}>{fmt(r.cashFromTrading||0)}</td>;})}
                <td style={Object.assign({},tot,totB)}>{fmt(totals("cashFromTrading"))}</td>
              </tr>
            </>);
          })()}
          <tr><td style={hdr} colSpan={rows.length+2}>Other Transactions</td></tr>
          {txCats.map(function(cat){if(cat.auto&&!rows.some(function(r){return (r.txDetail&&r.txDetail[cat.id])||0;}))return null;return (<tr key={cat.id}><td style={tdF}>{txLabel(cat,rows[0]&&rows[0].taxWord)}</td>{rows.map(function(r){return <td key={r.month} style={td}>{fmt(r.txDetail&&r.txDetail[cat.id]||0)}</td>;})}<td style={Object.assign({},tot,totB)}>{fmt(txTotals[cat.id])}</td></tr>);})}
          {/* The Word and Excel versions have always totalled this section; the
              screen listed the lines and went straight on to the Cashflow
              block, so the one view people actually work in was the one where
              the section did not add up. */}
          <tr>
            <td style={totF}>Total Other Transactions</td>
            {rows.map(function(r){return <td key={r.month} style={tot}>{fmt(r.otherTx||0)}</td>;})}
            <td style={Object.assign({},tot,totB)}>{fmt(totals("otherTx"))}</td>
          </tr>
          <tr><td style={hdr} colSpan={rows.length+2}>Cashflow</td></tr>
          <tr>
            <td style={rows[0].openingBalance<0?hlRF:hlGF}>Opening Balance</td>
            {rows.map(function(r){return <td key={r.month} style={r.openingBalance<0?hlR:hlG}>{fmt(r.openingBalance)}</td>;})}
            <td style={Object.assign({},rows[0].openingBalance<0?hlR:hlG,totB)}></td>
          </tr>
          <tr>
            <td style={totals("netCashflow")<0?hlRF:hlGF}>Net Cashflow</td>
            {rows.map(function(r){return <td key={r.month} style={r.netCashflow<0?hlR:hlG}>{fmt(r.netCashflow)}</td>;})}
            <td style={Object.assign({},totals("netCashflow")<0?hlR:hlG,totB)}>{fmt(totals("netCashflow"))}</td>
          </tr>
          <tr>
            <td style={rows[rows.length-1].closingBalance<0?hlRF:hlGF}>Closing Balance</td>
            {rows.map(function(r){return <td key={r.month} style={r.closingBalance<0?hlR:hlG}>{fmt(r.closingBalance)}</td>;})}
            <td style={Object.assign({},rows[rows.length-1].closingBalance<0?hlR:hlG,totB)}></td>
          </tr>
          {/* What the business is holding and owing at each month end. These
              are balances, not movements, so they do not total across the
              year - the total column stays blank, as it does for the opening
              and closing bank balance above. The spreadsheet has carried this
              section for a while; the screen did not, so stock bought out of
              the funding, the loan still to run and the GST owing could not
              be seen while the plan was being built. A row appears only when
              it has something in it, exactly as the expense rows do. */}
          {(function(){
            var taxWord=(rows[0]&&rows[0].taxWord)||"tax";
            var bal=[
              {k:"debtorsBal",  l:"Owed to you (excluding "+taxWord+")"},
              {k:"creditorsBal",l:"Owed by you (excluding "+taxWord+")"},
              {k:"stockBal",    l:"Stock on hand"},
              {k:"loanBalance", l:"Loan still to repay"},
              {k:"assetNbv",    l:"Equipment and vehicles, written down value",
                                 vals:assetNbvSeries(rows)},
              {k:"taxBal",      l:taxWord+" owing (or refund due)"},
              {k:"taxReserve",  l:"Income tax set aside, running total"},
              {k:"lossCarried", l:"Tax loss carried forward"}
            ].filter(function(x){
              var v=x.vals||rows.map(function(r){return r[x.k]||0;});
              return v.some(function(n){return n!==0;});
            });
            if(!bal.length)return null;
            return (<>
              <tr><td style={hdr} colSpan={rows.length+2}>Position at the end of each month</td></tr>
              {bal.map(function(x){return (
                <tr key={x.k}>
                  <td style={tdF}>{x.l}</td>
                  {rows.map(function(r,i){return <td key={r.month} style={td}>{fmt(x.vals?x.vals[i]:(r[x.k]||0))}</td>;})}
                  <td style={Object.assign({},tot,totB)}></td>
                </tr>);})}
            </>);
          })()}
        </tbody>
      </table>
    </div>
  );
  // The sentence sits above the table rather than inside it, so it does not
  // scroll sideways with the months.
  var p2c=profitToCashLine(rows,true);
  if(!p2c)return cftable;
  return (<>
    <div style={{fontSize:13,lineHeight:1.5,color:"#5A6C7E",margin:"0 0 8px"}}>{p2c}</div>
    {cftable}
  </>);
}

function ChartTip({active,payload,label}){
  if(!active||!payload||!payload.length)return null;
  return (
    <div style={{background:"#fff",border:"1px solid #E3E8F0",borderRadius:6,padding:"8px 12px",fontSize:13}}>
      <div style={{fontWeight:600,marginBottom:4}}>{label}</div>
      {payload.map(function(p,i){return <div key={i} style={{color:p.value<0?RED:GREEN_DARK,marginTop:2}}>{p.name}: {fmt(p.value)}</div>;})}
    </div>
  );
}

function CfCharts({rows,expCatsData}){
  const COLORS=["#01236D","#D0B16F","#1B4FA8","#5A6C7E","#5A6C7E","#29384A","#1F7A7C","#B14A38","#5A6C7E","#E3E8F0","#29384A","#E3E8F0","#EAF0F9","#EAF0F9"];
  const expPieData=(expCatsData||[]).map(function(c,i){
    var total=rows.reduce(function(s,r){return s+(r.expDetail&&r.expDetail[c.id]||0);},0);
    return total>0?{name:c.l,value:total,color:COLORS[i%COLORS.length]}:null;
  }).filter(Boolean);
  if(!rows||!rows.length)return null;
  const npData=rows.map(function(r){return{name:shortMonth(r.month),value:r.netProfit};});
  const cbData=rows.map(function(r){return{name:shortMonth(r.month),value:r.closingBalance};});
  const unitsData=rows.map(function(r){return{name:shortMonth(r.month),units:r.units||0,revenue:r.revenue||0};});
  // Profit to cash as a bridge. Rows tell you the pieces; the bridge tells
  // you the story - where profit started, what pulled it about, where the
  // bank ended up. Totals are navy, money added is green, money taken out
  // is red, which is the convention a bank manager will already know.
  const sumK=function(k){return rows.reduce(function(a2,r){return a2+(r[k]||0);},0);};
  const wfProfit=sumK("netProfit");
  const wfCash=rows[rows.length-1].closingBalance-rows[0].openingBalance;
  const wfSteps=[["Depreciation","depreciation"],["Interest","interestNonCash"],
                 ["Gain on sale","rcGainSale"],["Sales not yet collected","rcDebtors"],
                 ["Stock and suppliers","rcStockCred"],["Costs not yet paid","rcExpTiming"]]
    .map(function(p2){return{name:p2[0],v:sumK(p2[1])};}).filter(function(x){return Math.round(x.v)!==0;});
  const wfOther=Math.round(sumK("otherTx"));
  if(wfOther!==0)wfSteps.push({name:"Loans, assets and tax",v:wfOther});
  var wfRun=wfProfit;
  const wfData=[{name:"Net profit",base:Math.min(0,wfProfit),delta:Math.abs(wfProfit),kind:"total",val:wfProfit}]
    .concat(wfSteps.map(function(x){
      var from=wfRun, to=wfRun+x.v; wfRun=to;
      return {name:x.name,base:Math.min(from,to),delta:Math.abs(to-from),kind:x.v>=0?"up":"down",val:x.v};
    }))
    .concat([{name:"Cash movement",base:Math.min(0,wfCash),delta:Math.abs(wfCash),kind:"total",val:wfCash}]);
  const wfShow=Math.abs(wfCash-wfProfit)>=1;

  return (
    <div style={{marginTop:24}}>
      <div style={{fontSize:13,fontWeight:600,color:"#5A6C7E",margin:"0 0 8px",textTransform:"uppercase",letterSpacing:"0.05em"}}>Units Sold & Monthly Sales</div>
      <ResponsiveContainer width="100%" height={200}>
        <BarChart data={unitsData} margin={{top:4,right:8,left:8,bottom:0}}>
          <CartesianGrid strokeDasharray="3 3" stroke="#FCFCFA"/>
          <XAxis dataKey="name" tick={{fontSize:11}} axisLine={false} tickLine={false} interval={0} minTickGap={0}/>
          <YAxis yAxisId="left" tickFormatter={function(v){return v.toLocaleString();}} tick={{fontSize:11}} axisLine={false} tickLine={false} width={62}/>
          <YAxis yAxisId="right" orientation="right" tickFormatter={axisFmt} tick={{fontSize:11}} axisLine={false} tickLine={false} width={62}/>
          <Tooltip content={<ChartTip/>}/>
          <Legend wrapperStyle={{fontSize:11}}/>
          <Bar yAxisId="left" dataKey="units" name="Units Sold" radius={[3,3,0,0]} fill="#01236D"/>
          <Bar yAxisId="right" dataKey="revenue" name="Monthly Sales ($)" radius={[3,3,0,0]} fill="#1B4FA8"/>
        </BarChart>
      </ResponsiveContainer>
      <div style={{fontSize:13,fontWeight:600,color:"#5A6C7E",margin:"20px 0 8px",textTransform:"uppercase",letterSpacing:"0.05em"}}>Expenses Breakdown</div>
      {expPieData.length>0?(<div style={{display:"flex",gap:16,alignItems:"center"}}>
        <ResponsiveContainer width="50%" height={200}>
          <Recharts.PieChart>
            <Recharts.Pie data={expPieData} dataKey="value" cx="50%" cy="50%" outerRadius={80} label={false}>
              {expPieData.map(function(e,i){return <Cell key={i} fill={e.color}/>;}) }
            </Recharts.Pie>
            <Tooltip formatter={function(v,n){return[CUR+Math.round(v).toLocaleString(),n];}}/>
          </Recharts.PieChart>
        </ResponsiveContainer>
        <div style={{flex:1,fontSize:11,color:"#29384A"}}>
          {expPieData.map(function(e){return <div key={e.name} style={{display:"flex",alignItems:"center",gap:6,marginBottom:4}}>
            <div style={{width:10,height:10,borderRadius:2,background:e.color,flexShrink:0}}/>
            <span style={{flex:1}}>{e.name}</span>
            <span style={{fontWeight:600}}>${Math.round(e.value).toLocaleString()}</span>
          </div>;})}
        </div>
      </div>):<div style={{fontSize:13,color:"#5A6C7E",padding:"16px 0"}}>No expense data entered yet.</div>}
      <div style={{fontSize:13,fontWeight:600,color:"#5A6C7E",margin:"20px 0 8px",textTransform:"uppercase",letterSpacing:"0.05em"}}>Net Profit / (Loss)</div>
      <ResponsiveContainer width="100%" height={160}>
        <LineChart data={npData} margin={{top:4,right:24,left:8,bottom:0}}>
          <CartesianGrid strokeDasharray="3 3" stroke="#FCFCFA"/>
          <XAxis dataKey="name" tick={{fontSize:11}} axisLine={false} tickLine={false} interval={0} minTickGap={0}/>
          <YAxis tickFormatter={axisFmt} tick={{fontSize:11}} axisLine={false} tickLine={false} width={62}/>
          <Tooltip content={<ChartTip/>}/>
          <ReferenceLine y={0} stroke="#E3E8F0"/>
          <Line type="monotone" dataKey="value" name="Net Profit" stroke="#1F7A7C" strokeWidth={2} dot={function(p){return <circle key={p.key} cx={p.cx} cy={p.cy} r={4} fill={p.value<0?RED:GREEN} stroke="#fff" strokeWidth={1}/>;}} activeDot={{r:5}}/>
        </LineChart>
      </ResponsiveContainer>
      <div style={{fontSize:13,fontWeight:600,color:"#5A6C7E",margin:"20px 0 8px",textTransform:"uppercase",letterSpacing:"0.05em"}}>Closing Bank Balance</div>
      <ResponsiveContainer width="100%" height={160}>
        <BarChart data={cbData} margin={{top:4,right:8,left:8,bottom:0}}>
          <CartesianGrid strokeDasharray="3 3" stroke="#FCFCFA"/>
          <XAxis dataKey="name" tick={{fontSize:11}} axisLine={false} tickLine={false} interval={0} minTickGap={0}/>
          <YAxis tickFormatter={axisFmt} tick={{fontSize:11}} axisLine={false} tickLine={false} width={62}/>
          <Tooltip content={<ChartTip/>}/>
          <ReferenceLine y={0} stroke="#E3E8F0"/>
          <Bar dataKey="value" name="Closing Balance" radius={[3,3,0,0]}>
            {cbData.map(function(d,i){return <Cell key={i} fill={d.value<0?"#B14A38":"#1F7A7C"}/>;}) }
          </Bar>
        </BarChart>
      </ResponsiveContainer>
      {wfShow&&(<>
        <div style={{fontSize:13,fontWeight:600,color:"#5A6C7E",margin:"20px 0 2px",textTransform:"uppercase",letterSpacing:"0.05em"}}>From Profit to Cash</div>
        <div style={{fontSize:12.5,color:"#5A6C7E",margin:"0 0 10px",lineHeight:1.55,maxWidth:820}}>{profitToCashLine(rows)}</div>
        <ResponsiveContainer width="100%" height={230}>
          <BarChart data={wfData} margin={{top:4,right:8,left:8,bottom:0}}>
            <CartesianGrid strokeDasharray="3 3" stroke="#FCFCFA"/>
            <XAxis dataKey="name" tick={{fontSize:10}} axisLine={false} tickLine={false} interval={0}/>
            <YAxis tickFormatter={axisFmt} tick={{fontSize:11}} axisLine={false} tickLine={false} width={62}/>
            <Tooltip formatter={function(v,n,o){return[fmt((o&&o.payload&&o.payload.val)||0),(o&&o.payload&&o.payload.name)||""];}}
                     labelFormatter={function(){return "";}}/>
            <ReferenceLine y={0} stroke="#E3E8F0"/>
            <Bar dataKey="base" stackId="w" fill="transparent" isAnimationActive={false}/>
            <Bar dataKey="delta" stackId="w" radius={[3,3,0,0]}>
              {wfData.map(function(d,i){return <Cell key={i}
                fill={d.kind==="total"?"#01236D":(d.kind==="up"?"#1F7A7C":"#B14A38")}/>;})}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </>)}
    </div>
  );
}

// inp and sel are the app's shared input styles. They live inside App, so this
// component - which does not - can only see them if they are handed in. They
// are used by the "what if I took someone on" rows, which render only once a
// person has been added, so a missing style was invisible until the moment
// someone clicked the button, and then took the whole page down with a
// ReferenceError. They default to {} so the same mistake can never do worse
// than render an unstyled box.
function WhatIf({liveRows,wiRev,wiExp,wiCos,setWiRev,setWiExp,setWiCos,onBreakeven,bkLoading,bkText,onClearBreakeven,suggestBtn,suggestBtnBusy,busyLabel,enteredPrice,enteredCost,inp={},sel={},recalc=null,unitOne=function(){return "unit";}}){
  if(!liveRows||!liveRows.length)return null;
  var wiUnitsState=useState(0);var wiUnits=wiUnitsState[0];var setWiUnits=wiUnitsState[1];
  var wiPriceState=useState(0);var wiPrice=wiPriceState[0];var setWiPrice=wiPriceState[1];
  var wiCostState=useState(0);var wiCostU=wiCostState[0];var setWiCostU=wiCostState[1];
  var wiTeamState=useState(0);var wiTeam=wiTeamState[0];var setWiTeam=wiTeamState[1];
  var wiHiresState=useState([]);var wiHires=wiHiresState[0];var setWiHires=wiHiresState[1];
  var wiTotalExpState=useState(0);var wiTotalExp=wiTotalExpState[0];var setWiTotalExp=wiTotalExpState[1];

  // Units Sold stays a percentage - a percentage change in volume is the natural
  // way to think about it. Everything else is a dollar amount, so the slider
  // says exactly what it does: price and cost per unit, expenses per month.
  // Month labels taken from the forecast itself, so they match the cashflow
  // start date exactly as they do elsewhere in the app.
  function wiMonthLabel(m){
    var r=liveRows[m-1];
    return r&&r.month?shortMonth(r.month):("month "+m);
  }

  // Cost of any "what if I hired" people, month by month. Start months mean the
  // cost is not flat, so this is an array rather than a single figure.
  var wiHireMonthly=Array.from({length:12},function(_,i){
    return wiHires.reduce(function(s,h){
      var n=parseFloat(h.amt);
      if(isNaN(n))return s;
      var st=parseInt(h.start);
      if(isNaN(st)||st<1||st>12)st=1;
      return s+((i+1)>=st?n/12:0);
    },0);
  });
  var wiHireTotal=wiHireMonthly.reduce(function(s,v){return s+v;},0);

  // Everything the sliders change is expressed as an ADJUSTED PLAN and run
  // back through calcCashflow, rather than re-derived from the baseline rows
  // here. The old code accumulated NET PROFIT and called it the bank balance.
  // Profit is accrual and the bank is cash, so the closing balance was out by
  // depreciation, debtors, creditors, stock and any gain on sale - $8,871 on
  // the equipment-and-a-loan scenario with every slider still at zero. Running
  // the real engine also means tax, working capital and loan interest respond
  // to the scenario instead of being carried over or hand-rolled beside it.
  function wiSeries(fn){
    return liveRows.map(function(r,i){return "M"+(i+1)+":"+fn(r,i);}).join(",");
  }
  var wiPlan=(function(){
    var ov={};
    // Units already include whatever the Step 4 goals add. Price and cost are
    // taken back out of the baseline revenue rather than read from the entered
    // fields, so that at zero the adjusted plan reproduces the baseline to the
    // dollar instead of drifting by the rounding in a displayed average.
    ov.monthlyUnits=wiSeries(function(r){
      return Math.round((r.units||0)*(1+wiUnits/100));});
    ov.avgPrice=wiSeries(function(r){
      return Math.max(0,(r.units>0?(r.revProducts/r.units):0)+wiPrice).toFixed(6);});
    ov.avgCost=wiSeries(function(r){
      return Math.max(0,(r.units>0?(r.cogs/r.units):0)+wiCostU).toFixed(6);});
    // Each expense category is pinned to what the baseline actually charged,
    // with the scenario's extra wages and extra costs added on top. xDepn and
    // xInterest are pinned too and are simply ignored in the months the
    // forecast is working them out for itself.
    expCats.forEach(function(c){
      ov[c.id]=wiSeries(function(r,i){
        var v=(r.expDetail&&r.expDetail[c.id])||0;
        if(c.id==="xTeam")v+=wiTeam+(wiHireMonthly[i]||0);
        if(c.id==="xOtherExp"){
          // The Total Expenses slider is a change to the month as a whole, so
          // it is parked in Other expenses - but never so far below zero that
          // the month would spend a negative amount.
          var tot=(r.totalExpenses||0)+wiTeam+(wiHireMonthly[i]||0);
          v+=(tot+wiTotalExp<0)?-tot:wiTotalExp;
        }
        return Math.round(v);
      });
    });
    // The Step 4 carry-overs are already inside those series, so they are
    // switched off here or they would be counted a second time.
    ov.goalSalesApply="0";
    ov.goalExpApply="0";
    return ov;
  })();
  // Falling back to the baseline leaves the sliders inert rather than taking
  // the page down, if this is ever rendered without the recalc hook.
  const adj=(typeof recalc==="function"&&recalc(wiPlan))||liveRows;

  const sl={WebkitAppearance:"none",appearance:"none",width:"100%",height:4,borderRadius:2,background:"#E3E8F0",outline:"none",cursor:"pointer",accentColor:GREEN};

  // Price and cost come straight from Average sale price and Average cost per
  // unit on the Details tab, so the slider baseline matches what was entered.
  // Falls back to deriving them from the forecast if those fields are blank.
  var totUnits=liveRows.reduce(function(s,r){return s+(r.units||0);},0);
  var totRevProducts=liveRows.reduce(function(s,r){return s+(r.revProducts||0);},0);
  var totCogs=liveRows.reduce(function(s,r){return s+(r.cogs||0);},0);
  var baseValues={
    units:totUnits/12,
    price:enteredPrice||(totUnits>0?totRevProducts/totUnits:0),
    cost:enteredCost||(totUnits>0?totCogs/totUnits:0),
    team:liveRows.reduce(function(s,r){return s+(r.expDetail&&r.expDetail.xTeam||0);},0)/12,
    totalExp:liveRows.reduce(function(s,r){return s+r.totalExpenses;},0)/12,
  };

  // Dollar sliders span plus or minus the baseline, so the range always suits
  // the size of the business. A sensible fallback applies when a baseline is 0.
  function dollarRange(base){
    var r=Math.abs(Math.round(base));
    if(r<10)r=base>0?10:100;
    var step=Math.max(1,Math.round(r/50));
    return {max:r,step:step};
  }
  var rPrice=dollarRange(baseValues.price);
  var rCost=dollarRange(baseValues.cost);
  var rTeam=dollarRange(baseValues.team);
  var rTotal=dollarRange(baseValues.totalExp);

  var sliders=[
    {label:"Units Sold",sub:"% change in volume",val:wiUnits,set:setWiUnits,posColor:GREEN_DARK,negColor:RED,base:baseValues.units,isUnits:true,min:-50,max:50,step:1},
    {label:"Average Price",sub:"$ per "+unitOne(),val:wiPrice,set:setWiPrice,posColor:GREEN_DARK,negColor:RED,base:baseValues.price,isDollar:true,min:-rPrice.max,max:rPrice.max,step:rPrice.step},
    {label:"Average Cost",sub:"$ per "+unitOne(),val:wiCostU,set:setWiCostU,posColor:RED,negColor:GREEN_DARK,base:baseValues.cost,isDollar:true,min:-rCost.max,max:rCost.max,step:rCost.step},
    {label:"Total Expenses",sub:"$ per month",val:wiTotalExp,set:setWiTotalExp,posColor:RED,negColor:GREEN_DARK,base:baseValues.totalExp,isDollar:true,min:-rTotal.max,max:rTotal.max,step:rTotal.step},
  ];

  return (
    <div style={{marginTop:24}}>
      <div style={{display:"flex",alignItems:"baseline",justifyContent:"space-between",gap:12,marginBottom:16}}>
        <span style={{fontSize:13,fontWeight:600,color:"#5A6C7E",textTransform:"uppercase",letterSpacing:"0.05em"}}>What If Scenarios</span>
        {(wiUnits||wiPrice||wiCostU||wiTeam||wiTotalExp||wiHires.length)?(
          <button style={{fontFamily:"inherit",fontSize:13,fontWeight:600,color:"#01236D",background:"none",border:"1px solid #D0B16F",borderRadius:6,padding:"5px 12px",cursor:"pointer",flexShrink:0}}
            onClick={function(){setWiUnits(0);setWiPrice(0);setWiCostU(0);setWiTeam(0);setWiTotalExp(0);setWiHires([]);}}>Reset to baseline</button>
        ):null}
      </div>
      <div style={{display:"flex",gap:12,flexWrap:"wrap",position:"sticky",top:0,zIndex:5,background:"#fff",paddingBottom:12,marginBottom:20}}>
        {[{label:"Total Net Profit",base:liveRows.reduce(function(s,r){return s+r.netProfit;},0),adj:adj.reduce(function(s,r){return s+r.netProfit;},0)},
          {label:"Closing Bank Balance",base:liveRows[liveRows.length-1].closingBalance,adj:adj[adj.length-1].closingBalance}
        ].map(function(item,idx){
          var diff=item.adj-item.base;
          var pct=item.base!==0?Math.round(diff/Math.abs(item.base)*100):0;
          var color=diff>0?GREEN_DARK:diff<0?RED:"#5A6C7E";
          return (<div key={idx} style={{flex:1,minWidth:180,background:"#FCFCFA",borderRadius:6,padding:"12px 16px",border:"1px solid #E3E8F0"}}>
            <div style={{fontSize:11,color:"#5A6C7E",fontWeight:600,textTransform:"uppercase",letterSpacing:"0.05em",marginBottom:6}}>{item.label}</div>
            <div style={{fontSize:18,fontWeight:700,color:"#29384A"}}>{fmt(item.adj)}</div>
            <div style={{fontSize:13,color:color,marginTop:4,fontWeight:500}}>
              {diff===0?"No change":(diff>0?"▲ ":"▼ ")+fmt(Math.abs(diff))+" ("+Math.abs(pct)+"% "+(diff>0?"increase":"decrease")+")"}
            </div>
            <div style={{fontSize:11,color:"#5A6C7E",marginTop:2}}>Baseline: {fmt(item.base)}</div>
          </div>);
        })}
      </div>
      {/* The breakeven card used to sit inside the sticky row above. Once the
          AI answer landed the sticky block grew taller than the window, pinned
          itself to the top and there was no way to scroll down to the sliders.
          Only the two headline figures belong up there - they are what you
          watch while dragging a slider. This grows, so it sits in the page. */}
        {(function(){
        // Breakeven is arithmetic, so it is worked out here rather than asked
        // for. The AI is used for how to get there, not for the number itself.
        var tUnits=liveRows.reduce(function(s,r){return s+(r.units||0);},0);
        var tCogs=liveRows.reduce(function(s,r){return s+(r.cogs||0);},0);
        var tExp=liveRows.reduce(function(s,r){return s+(r.totalExpenses||0);},0);
        var tRevP=liveRows.reduce(function(s,r){return s+(r.revProducts||0);},0);
        var tNp=liveRows.reduce(function(s,r){return s+(r.netProfit||0);},0);
        var price=tUnits?tRevP/tUnits:0;
        var cost=tUnits?tCogs/tUnits:0;
        var contrib=price-cost;
        var beUnits=contrib>0?Math.ceil(tExp/contrib):null;
        return (
          <div style={{border:"1px solid #E3E8F0",borderRadius:12,padding:"12px 16px",marginBottom:20,background:"#FCFCFA"}}>
            <div style={{fontSize:13,fontWeight:700,color:"#01236D",marginBottom:8}}>Breakeven</div>
            {contrib>0?(
              <div style={{fontSize:13,color:"#29384A",lineHeight:1.6,marginBottom:10}}>
                Each unit contributes <strong>{fmt2(Math.round(contrib*100)/100)}</strong> after its cost. To cover {fmt(Math.round(tExp))} of expenses you need to sell about <strong>{beUnits.toLocaleString()} units</strong> over the year — you are forecasting <strong>{Math.round(tUnits).toLocaleString()}</strong>.
                {tUnits>=beUnits?<span style={{color:"#1F7A7C"}}> That is above breakeven.</span>:<span style={{color:"#B14A38"}}> That is {Math.round(beUnits-tUnits).toLocaleString()} short.</span>}
              </div>
            ):(
              <div style={{fontSize:13,color:"#B14A38",lineHeight:1.6,marginBottom:10}}>
                Each unit costs at least as much as it sells for, so no level of sales will reach breakeven until the price or the unit cost changes.
              </div>
            )}
            <button style={bkLoading?suggestBtnBusy:suggestBtn} onClick={onBreakeven} disabled={bkLoading}>
              {bkLoading?busyLabel("Working on it\u2026")
                :(contrib>0&&beUnits!==null&&tUnits>=beUnits
                   ?"How much room do I have?"
                   :"How would I break even?")}
            </button>
            {!!bkText&&(
              <div style={{marginTop:10,background:"#fff",border:"1px solid #E3E8F0",borderRadius:6,padding:"12px 14px"}}>
                <div style={{fontSize:13,color:"#29384A",lineHeight:1.7,whiteSpace:"pre-wrap"}}>{bkText}</div>
                <button style={{fontFamily:"inherit",fontSize:13,fontWeight:600,color:"#5A6C7E",background:"none",border:"1px solid #E3E8F0",borderRadius:6,padding:"5px 12px",cursor:"pointer",marginTop:10}}
                  onClick={onClearBreakeven}>Clear</button>
              </div>
            )}
          </div>
        );
        })()}
      <div style={{border:"1px solid #E3E8F0",borderRadius:12,padding:"14px 16px",marginBottom:20,background:"#FCFCFA"}}>
        <div style={{fontSize:13,fontWeight:700,color:"#01236D",marginBottom:4}}>What if I took someone on?</div>
        <div style={{fontSize:13,color:"#5A6C7E",marginBottom:10,lineHeight:1.5}}>
          Add a person to see what they would do to your profit and cash. This is a scenario only - it does not change your plan.
        </div>
        {wiHires.map(function(h,hi){return (
          <div key={hi} style={{display:"flex",gap:8,marginBottom:6,flexWrap:"wrap"}}>
            <input style={Object.assign({},inp,{flex:"1 1 140px",minWidth:0,fontSize:13})} placeholder="Name or role" value={h.name}
              onChange={function(e){var a=wiHires.slice();a[hi]=Object.assign({},a[hi],{name:e.target.value});setWiHires(a);}}/>
            <input style={Object.assign({},inp,{flex:"0 0 115px",textAlign:"right",fontSize:13})} placeholder="Annual $" value={h.amt}
              onChange={function(e){var a=wiHires.slice();a[hi]=Object.assign({},a[hi],{amt:e.target.value.replace(/[^0-9.-]/g,"")});setWiHires(a);}}/>
            <select style={Object.assign({},sel,{flex:"0 0 138px",fontSize:13,padding:"14px 14px"})} value={h.start||""}
              onChange={function(e){var a=wiHires.slice();a[hi]=Object.assign({},a[hi],{start:e.target.value});setWiHires(a);}}>
              <option value="">From {wiMonthLabel(1)}</option>
              {Array.from({length:11},function(_,k){var m=k+2;return <option key={m} value={String(m)}>From {wiMonthLabel(m)}</option>;})}
            </select>
            <button title="Remove" style={{fontFamily:"inherit",fontSize:15,lineHeight:1,color:"#5A6C7E",background:"none",border:"1px solid #E3E8F0",borderRadius:6,padding:"0 11px",cursor:"pointer"}}
              onClick={function(){var a=wiHires.slice();a.splice(hi,1);setWiHires(a);}}>&times;</button>
          </div>
        );})}
        <button style={{fontFamily:"inherit",fontSize:13,fontWeight:600,color:"#01236D",background:"none",border:"1px dashed #D0B16F",borderRadius:6,padding:"7px 12px",cursor:"pointer"}}
          onClick={function(){setWiHires(wiHires.concat([{name:"",amt:"",start:""}]));}}>+ Add a person</button>
        {wiHireTotal>0&&(
          <div style={{marginTop:10,paddingTop:10,borderTop:"1px solid #E3E8F0",fontSize:13,color:"#29384A",lineHeight:1.6}}>
            Adds <strong style={{color:"#B14A38"}}>{fmt(Math.round(wiHireTotal))}</strong> of cost over the 12 months
            {Math.round(Math.min.apply(null,wiHireMonthly))!==Math.round(Math.max.apply(null,wiHireMonthly))
              ? <span> &mdash; {fmt(Math.round(Math.min.apply(null,wiHireMonthly)))} to {fmt(Math.round(Math.max.apply(null,wiHireMonthly)))} a month</span>
              : <span> &mdash; {fmt(Math.round(wiHireMonthly[0]))} a month</span>}
          </div>
        )}
      </div>

      {sliders.map(function(s){
        // Units slider is a percentage; the rest are absolute dollar changes.
        var adjVal=s.isDollar?(s.base+s.val):Math.round(s.base*(1+s.val/100));
        if(s.isDollar&&adjVal<0)adjVal=0;
        var diff=adjVal-s.base;
        var color=s.val===0?"#5A6C7E":s.val>0?s.posColor:s.negColor;
        var dispBase=s.isUnits?Math.round(s.base).toLocaleString():fmt(Math.round(s.base));
        var dispAdj=s.isUnits?Math.round(adjVal).toLocaleString():fmt(Math.round(adjVal));
        var headline=s.isDollar?((s.val>0?"+":"")+fmt(s.val)):((s.val>0?"+":"")+s.val+"%");
        var dispDiff=s.isUnits?((diff>=0?"+":"")+Math.round(diff).toLocaleString()):((diff>=0?"+":"")+fmt(Math.round(diff)));
        return (
        <div key={s.label} style={{marginBottom:20}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"baseline",marginBottom:6}}>
            <span style={{fontSize:13,color:"#29384A"}}>{s.label} <span style={{fontSize:11,color:"#5A6C7E"}}>{s.sub}</span></span>
            <div style={{textAlign:"right"}}>
              <span style={{fontSize:13,fontWeight:600,color:color}}>{headline}</span>
              {s.val!==0&&!s.isDollar&&<span style={{fontSize:13,color:color,marginLeft:8}}>({dispDiff} / mo avg)</span>}
            </div>
          </div>
          <input type="range" min={s.min} max={s.max} step={s.step} value={s.val} style={sl} onChange={function(e){s.set(parseFloat(e.target.value));}}/>
          <div style={{display:"flex",justifyContent:"space-between",marginTop:3}}>
            <span style={{fontSize:11,color:"#5A6C7E"}}>Baseline avg: {dispBase}/mo</span>
            {s.val!==0&&<span style={{fontSize:11,color:color}}>Adjusted: {dispAdj}/mo</span>}
          </div>
        </div>
      );})}


    </div>
  );
}

function MonthGrid({keyPrefix,keyPostfix,storeKey,fdRef,onUpdate,GREEN,inp,btnSm,startMonth}){
  var post=keyPostfix||"";
  var start=(startMonth||1)-1;
  var verState=useState(0);var ver=verState[0];var setVer=verState[1];
  var srcState=useState(start);var setSrc=srcState[1];
  // Derived rather than set during render, so a change of start month cannot
  // trigger a state update loop.
  var src=Math.max(srcState[0], start);
  // Whether the months are currently all the same is read from the data, not
  // held as a toggle. A stale toggle meant that after applying a growth rate the
  // button still offered "Clear all months", so the first click wiped the values
  // instead of copying the new first month across.
  function allMonthsMatch(src){
    var v=fdRef.current[mKey(src)];
    if(!v||v==="0")return false;
    for(var m=start;m<12;m++){
      if(String(fdRef.current[mKey(m)]||"")!==String(v))return false;
    }
    return true;
  }
  // Label months from the cashflow start date set in Step 5 (format "YYYY-MM").
  // Falls back to M1..M12 until that date has been chosen.
  var SHORT_MONTHS=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  var cfs=(fdRef.current&&fdRef.current.cfStartDate)||"";
  var cfp=String(cfs).split("-");
  var sy=parseInt(cfp[0]),sm=parseInt(cfp[1]);
  var hasStart=!!(sy&&sm&&sm>=1&&sm<=12);
  function monthLabel(m){
    if(!hasStart)return "M"+(m+1);
    var idx=(sm-1+m)%12;
    var yr=sy+Math.floor((sm-1+m)/12);
    return SHORT_MONTHS[idx]+" "+String(yr).slice(2);
  }
  function mKey(m){return keyPrefix+(m+1)+post;}
  var mgNarrow=typeof window!=="undefined"&&window.matchMedia&&window.matchMedia("(max-width:600px)").matches;
  var mgStyle={display:"grid",gridTemplateColumns:mgNarrow?"repeat(3,1fr)":"repeat(6,1fr)",gap:mgNarrow?8:6};
  return (
    <div>
      <div key={storeKey+"-"+ver} style={mgStyle}>
        {Array.from({length:12},function(_,m){
          var key=mKey(m);
          var locked=m<start;
          return (<div key={m+"-"+ver}>
              <label style={{fontSize:11,color:locked?"#E3E8F0":"#5A6C7E",marginBottom:2,display:"block",textAlign:"center"}}>{monthLabel(m)}</label>
              <input style={Object.assign({},inp,{textAlign:"right",padding:"6px 8px",fontSize:13,lineHeight:"normal"},locked?{background:"#FCFCFA",color:"#E3E8F0",cursor:"not-allowed"}:{})} defaultValue={locked?"":fdRef.current[key]||""} placeholder={locked?"-":"0"} readOnly={locked} onChange={locked?undefined:function(e){
                fdRef.current[key]=e.target.value;
                var parts=Array.from({length:12},function(_,n){return n<start?"0":fdRef.current[mKey(n)]||"0";});
                fdRef.current[storeKey]=parts.map(function(v,n){return "M"+(n+1)+":"+v;}).join(",");
                if(onUpdate)onUpdate();
              }}/>
            </div>);
        })}
      </div>
      <div style={{display:"flex",gap:6,alignItems:"center",marginTop:6,flexWrap:"wrap"}}>
        <select style={Object.assign({},btnSm,{fontSize:11,padding:"6px 8px",cursor:"pointer"})}
          value={src} onChange={function(e){setSrc(parseInt(e.target.value));}}
          title="Which month to copy from">
          {Array.from({length:12-start},function(_,k){var m=start+k;return <option key={m} value={m}>From {monthLabel(m)}</option>;})}
        </select>
        <button style={Object.assign({},btnSm,{fontSize:11})} onClick={function(){
          if(allMonthsMatch(src)){
            Array.from({length:12},function(_,m){if(m>=start)fdRef.current[mKey(m)]="";});
            fdRef.current[storeKey]="";
          } else {
            var v=fdRef.current[mKey(src)]||"";
            if(!v||v==="0")return;   // guarded by the disabled state below
            Array.from({length:12},function(_,m){if(m>=start)fdRef.current[mKey(m)]=v;});
            fdRef.current[storeKey]=Array.from({length:12},function(_,m){return "M"+(m+1)+":"+(m<start?"0":fdRef.current[mKey(m)]||"0");}).join(",");
          }
          setVer(function(n){return n+1;});
          if(onUpdate)onUpdate();
        }}
          disabled={!allMonthsMatch(src)&&!(fdRef.current[mKey(src)]&&fdRef.current[mKey(src)]!=="0")}
          title={!allMonthsMatch(src)&&!(fdRef.current[mKey(src)]&&fdRef.current[mKey(src)]!=="0")?"Enter an amount in "+monthLabel(src)+" first":""}
        >{allMonthsMatch(src)?"Clear all months":"Copy to all months"}</button>
      </div>
    </div>
  );
}

// Defined at module level, not inside App. A component declared inside another
// component gets a fresh identity on every render, so React unmounts and
// remounts its whole subtree - which wiped the month grids' internal state.
function FinSection(props){
  var open=!!props.open;
  // One question at a time: the wizard header above already names the
  // question and says what it covers, so the section banner underneath was a
  // second heading saying the same thing. In that mode there is nothing to
  // open or close either, so the whole strip goes and the fields sit
  // directly under the question.
  if(props.plainTitle)return <div style={{marginBottom:12}}>{props.children}</div>;
  var title=props.title;
  return (
    <div style={{border:"1px solid #E3E8F0",borderRadius:12,marginBottom:12,overflow:"hidden"}}>
      <button
        onClick={props.onToggle}
        style={{width:"100%",display:"flex",alignItems:"center",gap:10,padding:"12px 14px",background:open?"#FCFCFA":"#fff",border:"none",borderBottom:open?"1px solid #E3E8F0":"none",cursor:"pointer",fontFamily:"inherit",textAlign:"left"}}>
        <span style={{fontSize:13,color:"#5A6C7E",transform:open?"rotate(90deg)":"none",transition:"transform 0.15s",display:"inline-block"}}>▶</span>
        <span style={{fontSize:15,fontWeight:700,color:"#01236D",flex:1}}>{title}</span>
        {props.hint&&<span style={{fontSize:11,color:props.hintColor||"#5A6C7E",fontWeight:props.hintColor?700:400}}>{props.hint}</span>}
      </button>
      {open&&<div style={{padding:"14px"}}>{props.children}</div>}
    </div>
  );
}

export default function App(){
  var savedState=useState(function(){
    try{
      var d=JSON.parse(localStorage.getItem(STORAGE_KEY)||"{}");
      // Plans built before the registration checkbox existed carry a tax rate
      // but no flag. Setting it here once means the box shows ticked and the
      // forecast is unchanged, rather than the tax quietly disappearing.
      if(d&&typeof d==="object"&&d.taxRegistered===undefined){
        d.taxRegistered=((parseFloat(d.taxRate)||0)>0)?"1":"";
      }
      repairMonthGrids(d);
      (function(){
        var carry=[];
        if(String(d.assets||"").trim())carry.push("Assets the business owns: "+String(d.assets).trim());
        if(String(d.debt||"").trim())carry.push("Money the business owes: "+String(d.debt).trim());
        if(!carry.length)return;
        var note=String(d.extra5||"").trim();
        d.extra5=(note?note+"\n":"")+carry.join("\n");
        d.assets=""; d.debt="";
        // Written back now so it happens once, rather than being redone from
        // the same stored values on every load until something else saves.
        try{ localStorage.setItem(STORAGE_KEY,JSON.stringify(d)); }catch(e){}
      })();
      // Set before the first render, so no figure is ever drawn with the wrong
      // symbol and then corrected.
      setCurrency(d.currencySym);
      return d;
    }catch(e){return{};}
  });
  var savedData=savedState[0];

  var fdRef=useRef(savedData);
  // Guarded like every other read in the file. Unwrapped, this threw during
  // render wherever storage access is blocked - a private window, cookies
  // disabled, enterprise policy - and the customer got a white page.
  var stepState=useState(function(){
    try{ return parseInt(localStorage.getItem("bpg_step")||"0")||0; }catch(e){ return 0; }
  });
  var step=stepState[0];var setStep=stepState[1];
  var tabState=useState("plan");var tab=tabState[0];var setTab=tabState[1];
  var previewTabState=useState("inputs");var previewTab=previewTabState[0];var setPreviewTab=previewTabState[1];
  var cfStartState=useState(fdRef.current.cfStartDate||"");var cfStart=cfStartState[0];var setCfStart=cfStartState[1];
  // Held in state, not just in fdRef, because ticking it reveals a note about
  // how amounts should be entered - that needs a re-render to appear.
  var curState=useState(fdRef.current.currencySym||"$");var curSym=curState[0];var setCurSym=curState[1];
  // What this business calls its products/services tax. GST in NZ, Australia,
  // Singapore and India; VAT in the UK, Ireland and Europe; HST or GST/PST in
  // Canada. Naming it properly matters because it appears throughout the app
  // and in the AI prompts.
  var taxNameState=useState(fdRef.current.taxName||"");var taxName=taxNameState[0];var setTaxName=taxNameState[1];
  // Falls back to the neutral term until the user names their own tax.
  function taxLabel(){ return taxName||"products/services tax"; }
  // "GST owing" keeps its capitals; "products/services tax owing" needs one.
  function cap1(t){ return String(t||"").charAt(0).toUpperCase()+String(t||"").slice(1); }
  // Income tax. A company and a trust have a rate of their own; a sole
  // trader or a partnership is taxed in the owner's hands at whatever their
  // marginal rate is, which depends on income this app never sees. So those
  // get no default - a guess there is worse than a blank.
  function incTaxSuggest(){
    var t=String(fdRef.current.bizType||"");
    if(t==="Company (Ltd)")return {rate:"28",why:"Companies are taxed at 28% in New Zealand."};
    if(t==="Trust")return {rate:"39",why:"Trustee income is taxed at 39% in New Zealand."};
    if(t==="Sole Trader"||t==="Partnership")
      return {rate:"",why:"A "+t.toLowerCase()+" is taxed in the owner's hands, so this is your own marginal rate - 10.5% up to $15,600, 17.5% to $53,500, 30% to $78,100, 33% to $180,000, then 39%. Use the rate your next dollar of income is taxed at."};
    return {rate:"",why:"The rate depends on how the business is set up and, for a sole trader or partnership, on the owner's own income."};
  }
  function taxSchedNow(){
    var f=fdRef.current;
    if(f.taxFreq)return {freq:f.taxFreq,first:String(f.taxFirstM||"1")};
    var on=[];
    for(var m=1;m<=12;m++)if(f["taxPayM"+m])on.push(m);
    if(!on.length)return {freq:"monthly",first:"1"};
    if(on.length===12)return {freq:"monthly",first:"1"};
    var step=on.length>1?on[1]-on[0]:0;
    var even=on.length>1&&on.every(function(v,i){return i===0||v-on[i-1]===step;});
    if(even&&(step===2||step===6)&&on[0]+step*(on.length-1)>12-step)
      return {freq:String(step),first:String(on[0])};
    return {freq:"pick",first:String(on[0])};
  }
  function setTaxSchedule(freq,firstM){
    var f=fdRef.current;
    f.taxFreq=freq; f.taxFirstM=String(firstM||"1");
    if(freq!=="pick"){
      var step=freq==="monthly"?1:parseInt(freq,10);
      var start=freq==="monthly"?1:(parseInt(f.taxFirstM,10)||1);
      for(var m=1;m<=12;m++)f["taxPayM"+m]="";
      // Monthly is every month, which the forecast also treats as the
      // default when nothing is ticked - set them anyway so the stored
      // answer and the screen always agree.
      for(var k=start;k<=12;k+=step)f["taxPayM"+k]="1";
    }
    saveToStorage();refreshLive();
    setAvgSalesVer(function(v){return v+1;});
  }
  var taxRegState=useState(fdRef.current.taxRegistered==="1");var taxReg=taxRegState[0];var setTaxReg=taxRegState[1];
  // Date established needs state for the same reason the cashflow start date
  // does. These are controlled selects, and React restores a controlled
  // value to the prop from the last render once the event finishes - so
  // writing only to fdRef made the choice snap back. Desktop often hid it
  // behind an unrelated re-render; a phone picker made it happen every time.
  var bizDateState=useState(fdRef.current.bizDate||"");var bizDate=bizDateState[0];var setBizDate=bizDateState[1];
  // Branding for the exported plan. The logo is held as a data URI in fdRef, so
  // it persists in local storage and travels in the backup file like anything
  // else - which is exactly why it must be downscaled first: local storage runs
  // to about 5MB total and already holds the whole plan, so a photo straight off
  // a phone would blow the quota and break saving entirely.
  var logoState=useState(fdRef.current.brandLogo||"");var brandLogo=logoState[0];var setBrandLogo=logoState[1];
  var brandColourState=useState(fdRef.current.brandColour||"");var brandColour=brandColourState[0];var setBrandColour=brandColourState[1];
  var useOwnStylesState=useState(fdRef.current.brandOwnStyles==="1");var useOwnStyles=useOwnStylesState[0];var setUseOwnStyles=useOwnStylesState[1];
  var logoErrState=useState("");var logoErr=logoErrState[0];var setLogoErr=logoErrState[1];
  var showOutputState=useState(false);var showOutput=showOutputState[0];var setShowOutput=showOutputState[1];
  var planFailedState=useState(false);var planFailed=planFailedState[0];var setPlanFailed=planFailedState[1];
  var showBackupHelpState=useState(false);var showBackupHelp=showBackupHelpState[0];var setShowBackupHelp=showBackupHelpState[1];
  // The clock shown beside the backup button, so the automatic save is
  // visible rather than silent. Seeded to " " when a plan is already in
  // storage at load: saved, but we do not know when.
  var savedAtState=useState(function(){try{return localStorage.getItem(STORAGE_KEY)?" ":"";}catch(e){return "";}});var savedAt=savedAtState[0];var setSavedAt=savedAtState[1];
  var showClearState=useState(false);var showClear=showClearState[0];var setShowClear=showClearState[1];
  var helpOpenState=useState("");var helpOpen=helpOpenState[0];var setHelpOpen=helpOpenState[1];
  var showHelpState=useState(false);var showHelp=showHelpState[0];var setShowHelp=showHelpState[1];
  var helpPickState=useState("");var helpPick=helpPickState[0];var setHelpPick=helpPickState[1];
  // Which walkthrough is open in the Help centre, and the element to seek on.
  var vidPickState=useState(0);var vidPick=vidPickState[0];var setVidPick=vidPickState[1];
  var helpVideoRef=useRef(null);
  var vidSeekState=useState(0);var vidSeek=vidSeekState[0];var setVidSeek=vidSeekState[1];
  // The offer of a walkthrough at the top of a step. Dismissed per step and
  // remembered, because a bar that cannot be got rid of stops being read.
  var barHideState=useState(function(){
    try{ return JSON.parse(localStorage.getItem("bpd_vidbar_hidden")||"{}"); }catch(e){ return {}; }
  });
  var barHide=barHideState[0];var setBarHide=barHideState[1];
  function hideBar(n){
    var next=Object.assign({},barHide); next[n]=1;
    setBarHide(next);
    try{ localStorage.setItem("bpd_vidbar_hidden",JSON.stringify(next)); }catch(e){}
  }
  // Open the Help centre on a given chapter. If that video is already on
  // screen the element can be seeked at once; otherwise the seek is held
  // until the new element reports its duration.
  function openHelpAt(n,t){
    var el=helpVideoRef.current;
    if(vidPick===n&&el){ el.currentTime=t; var pr=el.play(); if(pr&&pr.catch)pr.catch(function(){}); }
    else { setVidSeek(t); setVidPick(n); }
    setShowHelp(true);
  }
  // The one-time explanation of where the plan lives. Shown after they have
  // typed something real, never on arrival: before anyone has invested
  // anything there is nothing to protect and no reason to read it. The
  // previous full-screen welcome overlay was removed for exactly that.
  var showStorageNoteState=useState(false);var showStorageNote=showStorageNoteState[0];var setShowStorageNote=showStorageNoteState[1];
  var seenNoteRef=useRef(true);
  // When a backup file was last downloaded. Distinct from the save clock
  // above in every way that matters: this one is the copy the customer
  // holds, and the only one that survives a cleared browser.
  var lastBackupState=useState(0);var lastBackup=lastBackupState[0];var setLastBackup=lastBackupState[1];
  var baseVolRef=useRef(null);

  // Storage health. saveBrokeRef mirrors the state so saveToStorage, which runs
  // on every keystroke, can test it without forcing a re-render each time.
  var saveBrokeState=useState(false);var saveBroke=saveBrokeState[0];var setSaveBroke=saveBrokeState[1];
  var saveBrokeRef=useRef(false);
  var saveRev=useRef(0);
  var lastSavedRef=useRef(0);
  var staleTabState=useState(false);var staleTab=staleTabState[0];var setStaleTab=staleTabState[1];
  // Bumped whenever fdRef is filled from outside the form - the intake, an
  // import. Step 1's fields are uncontrolled (defaultValue, read once on
  // mount), so without a remount they keep showing whatever they mounted with:
  // blank boxes, and a Stage dropdown displaying the first option while a
  // different value sits in the plan and goes into every AI prompt.
  var formVerState=useState(0);var formVer=formVerState[0];var setFormVer=formVerState[1];

  // The four blanks that assemble the position statement. The hardest field
  // in the app - it asks for a composed sentence, not a fact - so Step 1 asks
  // for four short phrases instead and writes the sentence from them.
  var POS_ROWS=[
    {k:"posWho",lead:"For",ph:"shoppers at weekend markets"},
    {k:"posNeed",lead:"who",ph:"want a proper coffee without losing their spot"},
    // Just "is a", not "<business name> is a". A long name made this label
    // wider than the other three, so its input started further right on
    // desktop and wrapped onto its own line on a phone. The name still
    // appears, in the live preview below.
    {k:"posWhat",lead:"is a",ph:"mobile espresso cart"},
    {k:"posBenefit",lead:"that will",ph:"bring cafe-quality coffee straight to them"}
  ];

  // Built from whichever parts are present, so a half-finished answer still
  // produces a grammatical sentence rather than one with holes in it.
  function assemblePosition(){
    var f=fdRef.current;
    // Trailing punctuation is stripped per part, not just off the end. Someone
    // who types "after-school club." into a middle blank would otherwise get
    // "...is an after-school club. that will give them evenings back."
    function part(v){ return String(v||"").trim().replace(/[.,;:]+$/,"").trim(); }
    var who=part(f.posWho);
    var need=part(f.posNeed);
    var what=part(f.posWhat);
    var ben=part(f.posBenefit);
    var name=String(f.bizName||"").trim()||"this business";
    // Both halves or nothing. Filling one and inventing the other produced
    // "For shoppers, Rolling Beans is a business." - grammatical, and worse
    // than an empty field, because it looks answered.
    if(!who||!what)return "";
    // "is a accounting app" otherwise. The exceptions are the words that start
    // with a vowel but sound like a consonant - unique, university, used, euro.
    var art=/^[aeiou]/i.test(what)&&!/^(uni|use|usu|ubi|eu|one)/i.test(what)?"an":"a";
    if(/^(a|an|the)\s/i.test(what))art="";      // they typed their own article
    var s="For "+who;
    if(need)s+=" who "+need;
    s+=", "+name+" is "+(art?art+" ":"")+what;
    if(ben)s+=" that will "+ben;
    return s.replace(/\.+$/,"")+".";
  }

  // Saving the statement, and keeping "what the business does" in step with
  // it.
  //
  // The intake used to ask "what does it do and who for?" as its own question,
  // immediately before asking for the position statement - whose first and
  // third blanks are who it is for and what it is. Two of the four blanks were
  // therefore a retype of the question before. The description question is
  // gone, and description is now derived from the sentence.
  //
  // Only ever overwritten while it still matches what we last derived, so a
  // description typed by hand, or restored from a backup, is never clobbered
  // by someone tweaking a blank.
  // Returns true when it actually rewrote the statement, so a caller can
  // refresh the box showing it.
  function writePosition(){
    var built=assemblePosition();
    if(!built)return false;
    var f=fdRef.current;
    // Step 1 shows the finished sentence in an editable box under the blanks.
    // Someone who rewrites it there has said what they want in their own
    // words, and filling in another blank afterwards must not undo that.
    if(String(f.position||"").trim() && f.position!==f.posAuto)return false;
    f.position=built;
    f.posAuto=built;
    if(!String(f.description||"").trim() || f.description===f.descAuto){
      f.description=built;
      f.descAuto=built;
    }
    saveToStorage();
    return true;
  }

  // Drawings leave the bank without touching profit, which is the point of
  // the row - but it means the tax does not move either, and the forecast
  // carries no income tax line at all. Someone drawing more than the business
  // earns needs telling that the tax bill is still calculated on the profit,
  // and is not in these figures. What is true depends on how they are set up.
  function drawingsTaxNote(){
    var f=fdRef.current||{};
    var t=String(f.bizType||"");
    // The forecast does work out income tax now, so the old flat "no income
    // tax is included anywhere" was wrong the moment a rate was entered. What
    // the note has to say depends on whether a rate has been set, and on
    // whether the money is being set aside.
    var rate=parseFloat(f.incTaxRate||0)||0;
    var aside=String(f.incTaxAside||"")==="1";
    var common=rate
      ? (aside
          ? " This forecast estimates income tax at "+rate+"% of profit and sets it aside each month, so the closing balance already allows for paying it."
          : " This forecast estimates income tax at "+rate+"% of profit but does not take it out of the bank, so the closing balance makes no allowance for paying it.")
      : " No income tax is worked out in this forecast until you set a rate under Income tax, so allow for it separately.";
    if(t==="Company (Ltd)"){
      return "Money out of a company is either a shareholder salary - a business expense, so it belongs under Team in Money out - or drawings against your current account, which are not an expense and do not reduce the company\u2019s profit or its tax."+common;
    }
    if(t==="Trust"){
      return "Distributions are not a business expense and do not reduce the profit the trust is taxed on."+common;
    }
    // Sole Trader, Partnership, Other, or not yet answered.
    return "Drawings are not a business expense, so they do not reduce your profit or your tax. You are taxed on what the business earns, whatever you take out."+common;
  }

  var SELLS_OPTS=[{k:"products",l:"Products"},{k:"services",l:"Services"},{k:"both",l:"Both"}];
  var TERM_OPTS=[
    {k:"0",l:"In the month of the sale"},
    {k:"1",l:"The month after"},
    {k:"2",l:"Two months after"},
    {k:"split",l:"Half then, half the month after"}
  ];
  // Defaults to "0", which is how the forecast has always behaved, so an
  // existing plan that never answers these keeps exactly the figures it had.
  function TermsRow(props){
    // "In the month of the sale" is right for money coming in and wrong for
    // money going out: what you pay a supplier in follows the purchase.
    var word=props.event||"sale";
    return (<div style={{marginBottom:14}}>
      <div style={{fontSize:13,fontWeight:500,color:"#01236D",marginBottom:4,display:"block"}}>{props.label}</div>
      {props.help&&<span style={{fontSize:12.5,color:"#5A6C7E",marginBottom:5,display:"block",lineHeight:1.5}}>{props.help}</span>}
      <select style={Object.assign({},sel,{maxWidth:340})} value={fdRef.current[props.k]||"0"}
        onChange={function(e){fdRef.current[props.k]=e.target.value;saveToStorage();refreshLive();}}>
        {TERM_OPTS.map(function(o){return <option key={o.k} value={o.k}>{o.k==="0"?("In the month of the "+word):o.l}</option>;})}
      </select>
    </div>);
  }

  // What this business actually sells, in its own word.
  //
  // The whole forecast is units x price, and "units" is the right word for a
  // coffee cart and the wrong one for a consultant, a plumber or a clinic.
  // Asking someone for their "average cost per unit" makes them translate
  // before they can answer, and that translation is where a service business
  // decides the tool is not for them.
  //
  // Only the labels change. Nothing here touches the arithmetic.
  //
  // Read off the industry, which is free text, so this matches keywords and
  // falls back to units rather than guessing. bizType is no use - it is the
  // legal structure, not the trade.
  var UNIT_WORDS=[
    {one:"job",      many:"jobs",      re:/plumb|electric|build|construct|carpent|roof|paint|landscap|garden|mechanic|repair|trade|contractor|install|clean|handy/},
    {one:"client",   many:"clients",   re:/consult|advis|coach|account|bookkeep|legal|law|architect|financial|therap|counsel|salon|barber|physio|chiro|dent|vet|tutor/},
    {one:"project",  many:"projects",  re:/design|photograph|video|film|writ|marketing|agency|develop|creative|architect|freelanc/},
    {one:"booking",  many:"bookings",  re:/tour|travel|accommodat|hotel|motel|bnb|venue|event|hire|rental/},
    {one:"subscriber",many:"subscribers",re:/saas|software|subscription|app\b|platform|membership/},
    {one:"sale",     many:"sales",     re:/cafe|caf\u00e9|coffee|restaurant|food|beverage|hospitality|retail|shop|store|bar\b|bakery|grocer|market/}
  ];
  function unitWords(){
    var f=fdRef.current||{};
    var ind=String(f.industry||"").toLowerCase();
    // Industry first, because "plumbing" is more specific than "services".
    for(var i=0;i<UNIT_WORDS.length;i++){
      if(UNIT_WORDS[i].re.test(ind))return UNIT_WORDS[i];
    }
    // Then the answer to what they sell, which beats guessing "units" at a
    // consultant. Only reached when the industry text matched nothing.
    if(f.sells==="services")return {one:"job",many:"jobs"};
    if(f.sells==="both")return {one:"sale",many:"sales"};
    return {one:"unit",many:"units"};
  }
  function cap(w){ return String(w||"").charAt(0).toUpperCase()+String(w||"").slice(1); }
  function unitOne(){ return unitWords().one; }
  function unitMany(){ return unitWords().many; }

  // The sentence needs the "For" and the "is a" blanks: with either missing,
  // assemblePosition returns "" by design, because half a statement reads
  // worse than none. Nothing said so, so a half-filled set of blanks simply
  // did nothing and looked broken. Returns the blanks still needed.
  function positionBlanksNeeded(){
    var f=fdRef.current;
    function has(k){ return !!String(f[k]||"").trim(); }
    if(assemblePosition())return [];
    if(!has("posWho")&&!has("posNeed")&&!has("posWhat")&&!has("posBenefit"))return [];
    var need=[];
    if(!has("posWho"))need.push("For");
    if(!has("posWhat"))need.push("is a");
    return need;
  }

  // True when the blanks have a sentence to offer but writePosition is
  // refusing to write it, because the statement box holds something that did
  // not come from them.
  //
  // Two ways in. One is intended: you rewrote the sentence yourself, and
  // filling another blank must not wipe your words. The other is not - any
  // plan saved before posAuto existed has a position and no posAuto, so the
  // two can never match and the blanks are dead on arrival. Both looked
  // identical from the outside: you type in a blank and nothing happens, with
  // nothing on screen to say why.
  function positionHeldByUser(){
    var f=fdRef.current;
    if(!assemblePosition())return false;
    return !!String(f.position||"").trim() && f.position!==f.posAuto;
  }

  // Hands control back to the blanks: overwrite the statement with what they
  // currently assemble, and record it as theirs so they keep writing.
  function releasePositionToBlanks(){
    var built=assemblePosition();
    if(!built)return;
    var f=fdRef.current;
    f.position=built;
    f.posAuto=built;
    saveToStorage();
    bumpVoice("position");
  }

  // Shown only for a genuinely empty plan. Someone who has typed anything, or
  // imported a backup, is not a new user and should never see this.
  // Any real content anywhere means this is not a new user.
  //
  // This used to probe eight keys and ignore everything else - industry, team,
  // goals, vision, values, every expense category - so someone who had gone
  // straight to Step 5 and built a forecast would get the full-screen intake
  // dropped over their work.
  // The first-visit welcome overlay and the first-time Finances overlay were
  // removed. Both were full-screen modals shown before the user had done
  // anything. The bpd_seen_welcome and bpd_seen_finances keys are still cleared
  // in clearDevice so a machine that used an earlier build is left clean.
  var backupNameState=useState("");var backupName=backupNameState[0];var setBackupName=backupNameState[1];
  var showDirectionState=useState(false);var showDirection=showDirectionState[0];var setShowDirection=showDirectionState[1];
  // Seeded from the saved plan, so a reload shows the generated document
  // rather than an empty output pane.
  var planHtmlState=useState(function(){return (savedData&&savedData._planHtml)||"";});var planHtml=planHtmlState[0];var setPlanHtml=planHtmlState[1];
  var liveRowsState=useState(function(){return calcCashflow(fdRef.current);});
  var liveRows=liveRowsState[0];var setLiveRows=liveRowsState[1];
  var loadingState=useState(false);var loading=loadingState[0];var setLoading=loadingState[1];
  var loadMsgState=useState("");var loadMsg=loadMsgState[0];var setLoadMsg=loadMsgState[1];
  var legalStatusState=useState(fdRef.current.legalStatus||"");var legalStatus=legalStatusState[0];var setLegalStatus=legalStatusState[1];
  var goalsState=useState(Array.from({length:6},function(_,i){return fdRef.current["goal"+(i+1)]||"";}));
  var goals=goalsState[0];var setGoals=goalsState[1];
  var wiRevState=useState(0);var wiRev=wiRevState[0];var setWiRev=wiRevState[1];
  var wiExpState=useState(0);var wiExp=wiExpState[0];var setWiExp=wiExpState[1];
  var wiCosState=useState(0);var wiCos=wiCosState[0];var setWiCos=wiCosState[1];
  var showFeedbackState=useState(false);var showFeedback=showFeedbackState[0];var setShowFeedback=showFeedbackState[1];
  var showPrintState=useState(false);var showPrint=showPrintState[0];var setShowPrint=showPrintState[1];
  var fbRatingState=useState(0);var fbRating=fbRatingState[0];var setFbRating=fbRatingState[1];
  var fbTextState=useState("");var fbText=fbTextState[0];var setFbText=fbTextState[1];
  var fbEmailState=useState("");var fbEmail=fbEmailState[0];var setFbEmail=fbEmailState[1];
  var fbLoadState=useState(false);var fbLoad=fbLoadState[0];var setFbLoad=fbLoadState[1];
  var fbDoneState=useState(false);var fbDone=fbDoneState[0];var setFbDone=fbDoneState[1];
  var fbErrState=useState("");var fbErr=fbErrState[0];var setFbErr=fbErrState[1];
  var gridChecksState=useState(function(){
    var d=fdRef.current;
    var out={};
    // Rebuilt from every saved "<key>_monthly" flag rather than a fixed list.
    // The list missed the goal override grids, so after a reload their tick was
    // lost even though the monthly amounts were still saved.
    try{
      Object.keys(d).forEach(function(k){
        if(k.length>8&&k.slice(-8)==="_monthly"&&d[k]==="1"){
          out[k.slice(0,-8)]=true;
        }
      });
    }catch(e){}
    return out;
  });
  var gridChecks=gridChecksState[0];var setGridChecks=gridChecksState[1];
  var avgSalesVerState=useState(0);var avgSalesVer=avgSalesVerState[0];var setAvgSalesVer=avgSalesVerState[1];
  var avgSalesPreGrowthState=useState(null);var avgSalesPreGrowth=avgSalesPreGrowthState[0];var setAvgSalesPreGrowth=avgSalesPreGrowthState[1];
  var msVersionState=useState(0);var msVersion=msVersionState[0];var setMsVersion=msVersionState[1];
  var gsVersionState=useState(0);var gsVersion=gsVersionState[0];var setGsVersion=gsVersionState[1];
  var gsLoadingState=useState(false);var gsLoading=gsLoadingState[0];var setGsLoading=gsLoadingState[1];
  var gstLoadState=useState(false);var gstLoad=gstLoadState[0];var setGstLoad=gstLoadState[1];
  var gstNoteState=useState("");var gstNote=gstNoteState[0];var setGstNote=gstNoteState[1];
  var msLoadingState=useState(false);var msLoading=msLoadingState[0];var setMsLoading=msLoadingState[1];
  var tcLoadingState=useState(false);var tcLoading=tcLoadingState[0];var setTcLoading=tcLoadingState[1];
  var tcVersionState=useState(0);var tcVersion=tcVersionState[0];var setTcVersion=tcVersionState[1];
  var advLoadingState=useState(false);var advLoading=advLoadingState[0];var setAdvLoading=advLoadingState[1];
  var advVersionState=useState(0);var advVersion=advVersionState[0];var setAdvVersion=advVersionState[1];
  var visLoadingState=useState(false);var visLoading=visLoadingState[0];var setVisLoading=visLoadingState[1];
  var visVersionState=useState(0);var visVersion=visVersionState[0];var setVisVersion=visVersionState[1];
  var valLoadingState=useState(false);var valLoading=valLoadingState[0];var setValLoading=valLoadingState[1];
  var valVersionState=useState(0);var valVersion=valVersionState[0];var setValVersion=valVersionState[1];
  var compLoadingState=useState(false);var compLoading=compLoadingState[0];var setCompLoading=compLoadingState[1];
  var cswLoadingState=useState(false);var cswLoading=cswLoadingState[0];var setCswLoading=cswLoadingState[1];
  var bkLoadingState=useState(false);var bkLoading=bkLoadingState[0];var setBkLoading=bkLoadingState[1];
  var bkTextState=useState("");var bkText=bkTextState[0];var setBkText=bkTextState[1];
  // Finances step: sections collapse so the tab is not one long scroll, and
  // rarely-used expense categories stay hidden until asked for.
  var finOpenState=useState({start:false,sales:true,tax:false,inctax:false,other:false,tx:false,notes:false});
  var finOpen=finOpenState[0];var setFinOpen=finOpenState[1];
  function toggleFin(id){setFinOpen(function(p){var n=Object.assign({},p);n[id]=!p[id];return n;});}
  // Six of Starting position's twelve field groups only exist for a business
  // that is already trading - what it is owed, what it owes, stock and gear on
  // hand, and what the owner needs out of it. A startup answering them gets
  // twelve questions where it needed six.
  // Step 1 already asked what stage the business is at, so a business that
  // said Early stage or Established should not have to say it again here -
  // the box starts ticked for them. Once the box itself is touched that
  // answer is kept, and the stage stops overriding it.
  function stageIsTrading(v){ return /^(Early stage|Established)/.test(String(v||"")); }
  function finDetailChosen(){
    try{ return localStorage.getItem("bpd_fin_detail"); }catch(e){ return null; }
  }
  var finDetailState=useState(function(){
    var v=finDetailChosen();
    if(v==="1")return true;
    if(v!==null&&v!==undefined)return false;
    return stageIsTrading((savedData||{}).stage);
  });
  var finDetail=finDetailState[0];var setFinDetail=finDetailState[1];
  // Called when the stage answer changes in step 1. It only moves the box
  // while the box has never been touched.
  function syncTradingFromStage(){
    if(finDetailChosen()!==null&&finDetailChosen()!==undefined)return;
    var want=stageIsTrading(fdRef.current.stage);
    setFinDetail(function(cur){ return cur===want?cur:want; });
    refreshLive();
  }

  function chooseFinDetail(v){
    setFinDetail(v);
    try{ localStorage.setItem("bpd_fin_detail",v?"1":""); }catch(e){}
    // The extra questions sit in the middle of the flow, so landing back on
    // the same numbered step after the flow changes length would move you
    // somewhere you did not ask to be. Stay on the question you are looking at.
    var here=finFlowFor(finDetail)[Math.min(finStep,finFlowFor(finDetail).length-1)];
    var next=finFlowFor(v);
    for(var i=0;i<next.length;i++){ if(here&&next[i].id===here.id){ setFinStep(i); return; } }
    setFinStep(Math.min(finStep,next.length-1));
  }
  // Guided mode is one question at a time; "all" is the whole page, for
  // somebody returning to change a single figure. The choice is remembered.
  var finModeState=useState(function(){
    try{ return localStorage.getItem("bpd_fin_mode")||"guided"; }catch(e){ return "guided"; }
  });
  var finMode=finModeState[0];var setFinMode=finModeState[1];
  function chooseFinMode(m){
    setFinMode(m);
    try{ localStorage.setItem("bpd_fin_mode",m); }catch(e){}
  }
  var finStepState=useState(0);
  var finStep=finStepState[0];var setFinStep=finStepState[1];

  // Steps 1-4 get the same one-question-at-a-time treatment as Step 5, and
  // the same switch governs all five: somebody who wants the whole form
  // wants it everywhere, not step by step. The stored key is still
  // bpd_fin_mode so nobody's existing choice is thrown away.
  function guided(){ return finMode==="guided"; }

  // Each step body is a flat list of rows, so a question here is just a group
  // of those rows under one heading. The six fields at the top of Step 1 stay
  // together: a business name on a screen of its own would feel slower, not
  // easier.
  var STEP_FLOW=[
    [ {id:"basics",  l:"The basics",           hint:"name, where, how it is set up"},
      {id:"contact", l:"Main contact and your team",hint:"who the people are"},
      {id:"history", l:"Your story and the gap",hint:"how it began, and the problem it solves"},
      {id:"position",l:"Position statement",   hint:"four short phrases"},
      {id:"online",  l:"Online presence",      hint:"where people find you"},
      {id:"ip",      l:"Legal and intellectual property",hint:""},
      {id:"extra1",  l:"Anything else",        hint:"optional"} ],
    [ {id:"current",    l:"Customers today",       hint:"if you have any yet"},
      {id:"target",     l:"Your target customer",  hint:"who you are for"},
      {id:"market",     l:"Market opportunity",    hint:"how big it is"},
      {id:"competitors",l:"Your competitors",      hint:"who else does this"},
      {id:"compsw",     l:"How they measure up",   hint:"their strengths and weaknesses"},
      {id:"advantage",  l:"Your advantage",        hint:"why a customer picks you"},
      {id:"extra3",     l:"Anything else",         hint:"optional"} ],
    [ {id:"swot",    l:"SWOT",               hint:"strengths, weaknesses, opportunities, threats"},
      {id:"vision",  l:"Vision",             hint:"where this is going"},
      {id:"pos3",    l:"Position statement", hint:"from Step 1"},
      {id:"values",  l:"Values",             hint:"what you stand for"},
      {id:"goals",   l:"Goals",              hint:"the main steps to success"},
      {id:"extra2",  l:"Anything else",      hint:"optional"} ],
    [ {id:"g4",     l:"Your goals",      hint:"from Step 3"},
      {id:"spend4", l:"What it will take",hint:"the spend behind each goal"},
      {id:"extra4", l:"Anything else",   hint:"optional"} ]
  ];
  var qStepState=useState(0);
  var qStep=qStepState[0];var setQStep=qStepState[1];

  function stepFlow(i){
    var f=STEP_FLOW[i]||[];
    // No goals yet means the spend-per-goal matrix has nothing to show, so
    // it is left out rather than offered as a screen that can only tell you
    // to go back. Your goals stays, because that is where the way back is.
    if(i===3&&!goals.some(Boolean))f=f.filter(function(q){return q.id!=="spend4";});
    return f;
  }
  // Jump to a particular question of another step. setStepAndSave resets to
  // the first question, so the index is set after it.
  function goToQuestion(stepIdx,id){
    setShowDirection(false);
    setStepAndSave(stepIdx);
    var k=(STEP_FLOW[stepIdx]||[]).findIndex(function(q){return q.id===id;});
    if(k>=0)setQStep(k);
  }
  function swCount(){ return stepFlow(step).length; }
  function swIdx(){ return Math.min(qStep,Math.max(0,swCount()-1)); }
  function swNow(){ return stepFlow(step)[swIdx()]; }
  function swNext(){ return stepFlow(step)[swIdx()+1]; }
  // Guards every group in steps 1-4. Step 5 has its own fw().
  function sw(id){ return !guided()||!swCount()||swNow().id===id; }

  // One chain of Back and Next through the whole app: the last question of a
  // step leads to the first of the next, and Back from the first question of
  // a step returns to the LAST question of the one before, which is where
  // they actually were.
  function swGo(d){
    var i=swIdx()+d;
    if(i>=0&&i<swCount()){ setQStep(i); window.scrollTo(0,0); return; }
    var n=step+d;
    if(n<0||n>=stepDefs.length)return;
    setStepAndSave(n);
    setQStep(d>0?0:Math.max(0,stepFlow(n).length-1));
  }
  // Step 5 as one flat sequence of questions, not six sections of unequal
  // size. Starting position held twelve field groups and Other transactions
  // one, so the sections decided how much you met at once rather than what you
  // needed to answer next. `core` marks the questions every business has;
  // the rest exist only for one already trading and are skipped unless asked
  // for. `sec` says which section wrapper to show it in, so the chrome still
  // tells you where you are.
  var FIN_FLOW=[
    {id:"setup",     sec:"start", core:true,  l:"Where you are starting from",hint:"what you sell, currency, dates, what you need"},
    {id:"trading",   sec:"start", core:true,  l:"Where you are today",      hint:"cash in the bank, what you are owed, what you hold"},
    {id:"tax",       sec:"tax",   core:true,  l:"Products/services tax",   hint:"registration, rate, basis and months"},
    {id:"inctax",    sec:"inctax",core:true,  l:"Income tax",              hint:"the rate on your profit"},
    {id:"volume",    sec:"sales", core:true,  l:"How much you sell",        hint:"and how fast it grows"},
    {id:"price",     sec:"sales", core:true,  l:"What you charge",          hint:"your average price"},
    {id:"cost",      sec:"sales", core:true,  l:"What it costs you",        hint:"the direct cost of a sale"},
    {id:"terms",     sec:"sales", core:false, l:"When customers pay",       hint:"your terms"},
    {id:"othrev",    sec:"sales", core:false, l:"Other income",             hint:"grants, interest, rent"},
    {id:"spend",     sec:"other", core:true,  l:"What you spend",           hint:"your running costs"},
    {id:"stockterms",sec:"other", core:false, l:"Stock and supplier terms", hint:"when you pay"},
    {id:"depn",      sec:"other", core:true,  l:"Depreciation and interest",hint:"costs that are not cash"},
    {id:"tx",        sec:"tx",    core:false, l:"Loans, Assets and Other",hint:"money in and out"},
    {id:"notes",     sec:"notes", core:true,  l:"Anything else",            hint:"optional"}
  ];
  function finFlowFor(detail){
    return FIN_FLOW.filter(function(q){ return q.core||detail; });
  }
  function finFlow(){ return finFlowFor(finDetail); }
  function finCount(){ return finFlow().length; }
  function finIdx(){ return Math.min(finStep,finCount()-1); }
  function finNow(){ return finFlow()[finIdx()]; }
  function finNext(){ var f=finFlow(); return f[finIdx()+1]; }
  // One question at a time when guided; everything when not.
  function fw(id){ return finMode!=="guided"||finNow().id===id; }
  // The converter takes the tax off a figure you are about to type, so it only
  // belongs on a question that asks for one. These ask for a choice, a count
  // or a set of terms, and it was appearing on them purely because it heads
  // the whole section.
  var NO_AMOUNT_Q={sells:1,volume:1,terms:1,stockterms:1};
  function taxNoteHere(){ return finMode!=="guided"||!NO_AMOUNT_Q[finNow().id]; }
  function finVisible(k){ return finMode!=="guided"||finNow().sec===k; }
  function finIsOpen(k){ return finMode==="guided"?true:!!finOpen[k]; }
  function finToggle(k){ if(finMode!=="guided")toggleFin(k); }
  // Voice input. recKey is the field currently listening; voiceVer forces a
  // textarea to re-read its value after dictation or a tidy-up.
  var recKeyState=useState("");var recKey=recKeyState[0];var setRecKey=recKeyState[1];
  var voiceVerState=useState({});var voiceVer=voiceVerState[0];var setVoiceVer=voiceVerState[1];
  var tidyKeyState=useState("");var tidyKey=tidyKeyState[0];var setTidyKey=tidyKeyState[1];
  var undoTextState=useState({});var undoText=undoTextState[0];var setUndoText=undoTextState[1];
  var recRef=useRef(null);
  var peopleOpenState=useState({});var peopleOpen=peopleOpenState[0];var setPeopleOpen=peopleOpenState[1];
  var acOpenState=useState(false);var acOpen=acOpenState[0];var setAcOpen=acOpenState[1];
  var acTotalState=useState("");var acTotal=acTotalState[0];var setAcTotal=acTotalState[1];
  var acAiLoadState=useState(false);var acAiLoad=acAiLoadState[0];var setAcAiLoad=acAiLoadState[1];
  var acAiState=useState(null);var acAi=acAiState[0];var setAcAi=acAiState[1];
  // What it takes to get started, and the AI's go at working it out.
  var ncAiLoadState=useState(false);var ncAiLoad=ncAiLoadState[0];var setNcAiLoad=ncAiLoadState[1];
  var ncAiState=useState(null);var ncAi=ncAiState[0];var setNcAi=ncAiState[1];
  var seasAiLoadState=useState(false);var seasAiLoad=seasAiLoadState[0];var setSeasAiLoad=seasAiLoadState[1];
  var seasAiState=useState(null);var seasAi=seasAiState[0];var setSeasAi=seasAiState[1];
  var seasPickState=useState("");var seasPick=seasPickState[0];var setSeasPick=seasPickState[1];
  var rampVerState=useState(0);var rampVer=rampVerState[0];var setRampVer=rampVerState[1];
  var ncVerState=useState(0);var ncVer=ncVerState[0];var setNcVer=ncVerState[1];
  var apOpenState=useState(false);var apOpen=apOpenState[0];var setApOpen=apOpenState[1];
  var apTotalState=useState("");var apTotal=apTotalState[0];var setApTotal=apTotalState[1];
  // "Includes tax" toggles on the two helper calculators, plus the shared
  // converter. NZ owners generally know their prices GST-inclusive, so entering
  // a tax-exclusive figure means doing a division in their head - and typing
  // the inclusive number by mistake looks perfectly reasonable, which would
  // overstate revenue by the full rate with nothing to flag it.
  var apInclState=useState(false);var apIncl=apInclState[0];var setApIncl=apInclState[1];
  var acInclState=useState(false);var acIncl=acInclState[0];var setAcIncl=acInclState[1];
  // Units used by the two calculators. Blank falls back to the forecast, but a
  // figure typed here lets someone divide last year's sales by last year's
  // units - which is how most existing businesses actually know their average
  // price, and it also makes the calculators usable before any forecast units
  // have been entered.
  var apUnitsState=useState("");var apUnits=apUnitsState[0];var setApUnits=apUnitsState[1];
  var acUnitsState=useState("");var acUnits=acUnitsState[0];var setAcUnits=acUnitsState[1];
  // For businesses selling more than one thing. Rather than modelling each
  // product separately - which would touch the whole forecast, the What If
  // sliders and every export - the mix is blended into one weighted average
  // here, with the working shown. The forecast only needs total revenue and
  // total cost of sales, so a blended unit models a stable mix correctly.
  var apMixOpenState=useState(false);var apMixOpen=apMixOpenState[0];var setApMixOpen=apMixOpenState[1];
  var apMixState=useState([{name:"",qty:"",amt:""}]);var apMix=apMixState[0];var setApMix=apMixState[1];
  var acMixOpenState=useState(false);var acMixOpen=acMixOpenState[0];var setAcMixOpen=acMixOpenState[1];
  var acMixState=useState([{name:"",qty:"",amt:""}]);var acMix=acMixState[0];var setAcMix=acMixState[1];
  var convOpenState=useState("");var convOpen=convOpenState[0];var setConvOpen=convOpenState[1];
  var convAmtState=useState("");var convAmt=convAmtState[0];var setConvAmt=convAmtState[1];
  var apAiLoadState=useState(false);var apAiLoad=apAiLoadState[0];var setApAiLoad=apAiLoadState[1];
  var apAiState=useState(null);var apAi=apAiState[0];var setApAi=apAiState[1];
  var showAllExpState=useState(false);var showAllExp=showAllExpState[0];var setShowAllExp=showAllExpState[1];
  // One call suggests the whole set of expenses, so the model can balance the
  // categories against each other rather than pricing each in isolation. The
  // result is previewed and nothing is written until it is accepted.
  var expAiLoadState=useState(false);var expAiLoad=expAiLoadState[0];var setExpAiLoad=expAiLoadState[1];
  var expAiState=useState(null);var expAi=expAiState[0];var setExpAi=expAiState[1];
  var expAiPickState=useState({});var expAiPick=expAiPickState[0];var setExpAiPick=expAiPickState[1];
  // Which expense rows are on screen. Seeded from saved data and from the grid
  // toggles, then only added to - never recomputed from the current input value,
  // or a row would vanish the moment you cleared it.
  var revealedExpState=useState(function(){
    var s={};
    try{
      expCats.forEach(function(ec){
        var v=fdRef.current[ec.id];
        if(v===undefined||v===null||v==="")return;
        // "0" is a truthy string, so a stored zero used to reveal the row and
        // show a 12-month total of $0 for a category with no cost in it.
        if(String(v).indexOf("M")<0&&!(parseFloat(v)>0))return;
        s[ec.id]=true;
      });
    }catch(e){}
    return s;
  });
  var revealedExp=revealedExpState[0];var setRevealedExp=revealedExpState[1];
  function revealExp(id){
    if(revealedExp[id])return;
    setRevealedExp(function(p){var n=Object.assign({},p);n[id]=true;return n;});
  }
  var geLoadingState=useState(false);var geLoading=geLoadingState[0];var setGeLoading=geLoadingState[1];
  var geVersionState=useState(0);var geVersion=geVersionState[0];var setGeVersion=geVersionState[1];
  var compVersionState=useState(0);var compVersion=compVersionState[0];var setCompVersion=compVersionState[1];
  var compSwVersionState=useState(0);var compSwVersion=compSwVersionState[0];var setCompSwVersion=compSwVersionState[1];
  var swotVersionState=useState(0);var swotVersion=swotVersionState[0];var setSwotVersion=swotVersionState[1];
  var goalLoadingState=useState(false);var goalLoading=goalLoadingState[0];var setGoalLoading=goalLoadingState[1];
  var goalCardLoadingState=useState({});var goalCardLoading=goalCardLoadingState[0];var setGoalCardLoading=goalCardLoadingState[1];
  var goalCardVerState=useState({});var goalCardVer=goalCardVerState[0];var setGoalCardVer=goalCardVerState[1];
  var teamVersionState=useState(0);var teamVersion=teamVersionState[0];var setTeamVersion=teamVersionState[1];
  var goalSalesVerState=useState({});var goalSalesVer=goalSalesVerState[0];var setGoalSalesVer=goalSalesVerState[1];
  var adminMsgState=useState(function(){try{return localStorage.getItem("bpg_admin_msg")||"";}catch(e){return"";}});
  var adminMsg=adminMsgState[0];

  // Every full-size field - input, select, one-line textarea - is this tall.
  // They get there differently (an input from its line box, a select from
  // its padding, a textarea from autoGrow), so the figure lives here and the
  // three are tuned to it rather than each drifting on its own.
  var FIELD_H=52;
  var inp={width:"100%",fontFamily:"inherit",fontSize:16,color:"#29384A",background:"#fff",border:"1px solid #9AA8BC",borderRadius:10,padding:"12px 14px",outline:"none",boxSizing:"border-box",lineHeight:1.6};
  var ta=function(r){return Object.assign({},inp,{resize:"vertical",lineHeight:1.6,minHeight:FIELD_H});};
  // Two-column field rows. flex-basis 260px means the pair sits side by side on
  // desktop and stacks automatically on narrow screens, with no media query.
  // minWidth:0 stops a nested flex child (the date selects) forcing an overflow.
  var f2row={display:"flex",gap:14,flexWrap:"wrap",marginBottom:14};
  var f2col={flex:"1 1 260px",minWidth:0};
  // Grow a textarea to fit its content so nothing is hidden behind a scrollbar.
  // Height is reset to "auto" first so the box can shrink as well as grow.
  // overflow is only hidden once we have successfully measured - if measuring
  // fails the textarea keeps its default scrollbar rather than clipping text.
  // Measuring requires setting height to "auto" first so the box can shrink as
  // well as grow. The previous height is put back when nothing has changed, so
  // measuring never alters the page: collapsing and re-expanding every textarea
  // shifts the document height, which on a phone throws the scroll position to
  // the top and closes the keyboard.
  function autoGrow(el){
    if(!el||typeof el.scrollHeight!=="number")return;
    var prev=el.style.height;
    el.style.height="auto";
    // scrollHeight leaves out the border; box-sizing:border-box counts it in
    // style.height. Without this the box lands a border short and clips the
    // last line. Measured from the element so it holds whatever the border is.
    var border=el.offsetHeight-el.clientHeight;
    var h=el.scrollHeight;
    if(h>0){
      h=Math.max(h+border,FIELD_H);
      var next=h+"px";
      if(next===prev){el.style.height=prev;return;}
      el.style.height=next;
      el.style.overflowY="hidden";
    } else {
      el.style.height=prev;
    }
  }
  // Callback ref: fires on mount, and again whenever a textarea's key changes -
  // which is how the AI Suggest buttons refresh a field.
  // The measurement is repeated on the next frame because scrollHeight can be
  // wrong on first paint, before styles and web fonts have been applied - which
  // left pre-filled fields stuck at their minimum height.
  //
  // Held stable with useCallback. A fresh function identity each render makes
  // React detach and re-attach the ref on EVERY render, re-measuring every
  // textarea on the step - so a single keystroke in one field disturbed all of
  // them.
  var growRef=useCallback(function(el){
    if(!el)return;
    autoGrow(el);
    if(typeof requestAnimationFrame==="function")requestAnimationFrame(function(){autoGrow(el);});
  },[]);
  var growOn=function(e){autoGrow(e.target);};
  var sel=Object.assign({},inp,{cursor:"pointer",padding:"14px 14px"});
  var btnSm={fontFamily:"inherit",fontSize:13,padding:"6px 12px",borderRadius:6,border:"1px solid #E3E8F0",background:"#fff",cursor:"pointer",color:"#29384A"};
  var suggestBtn={fontFamily:"inherit",fontSize:13,padding:"8px 16px",borderRadius:6,border:"none",background:"#1B4FA8",cursor:"pointer",color:"#fff",fontWeight:500,flexShrink:0};
  // Busy state. The old version only swapped the label to "Suggesting..." on the
  // same gold button, which was easy to miss. This switches to navy with a
  // pulsing dot so it is obvious something is happening.
  var suggestBtnBusy=Object.assign({},suggestBtn,{background:"#01236D",cursor:"wait",fontWeight:700,boxShadow:"0 0 0 3px rgba(1,35,109,0.15)"});
  function busyLabel(t){return <span><span className="bpd-pulse" style={{display:"inline-block",width:8,height:8,borderRadius:"50%",background:"#D0B16F",marginRight:8,verticalAlign:"middle"}}/>{t}</span>;}

  // The app and the forecast are free. Payment buys the AI features only.
  //
  // This is a presentation check, not the gate. The real gate is in
  // netlify/functions/anthropic.js, which verifies the signed token and returns
  // 402 without one - editing localStorage here buys nothing but a nicer button.
  // Its job is to let a free user see what is locked before they click, rather
  // than pressing Suggest and waiting for a round trip to tell them no.
  //
  // Three states, because "you have not bought this yet" and "what you bought
  // has run out" need different words and different links.
  function aiAccess(){
    var exp=0,tok="";
    try{
      exp=parseInt(localStorage.getItem("bpd_access_expiry")||"0",10)||0;
      tok=localStorage.getItem("bpd_access_token")||"";
    }catch(e){ return "none"; }
    if(!exp||!tok)return "none";
    if(Date.now()>exp)return "expired";
    return "ok";
  }
  function hasAi(){ return aiAccess()==="ok"; }

  // One message, used by every locked AI button and by Generate Plan.
  function aiLockedNotice(){
    if(aiAccess()==="expired"){
      aiNotify(null,"Your access has run out, so the full AI is switched off. "+
        "You can still build and read your forecast on screen, and the three free suggestions keep working. Everything you have entered is safe on this device. "+
        "<a href=\"/verify.html\" style=\"color:#01236D;font-weight:700;\">Enter your email</a> to switch it back on, "+
        "or renew from $29.");
    }else{
      aiNotify(null,"This one is part of the full AI. "+
        "Building your 12-month forecast on screen and three AI suggestions are free and stay free - the downloads, the other suggestions and Generate Plan are what unlocking buys. "+
        "<a href=\"https://b-plandiy.com/#pricing\" style=\"color:#01236D;font-weight:700;\">Unlock the full AI from $29</a>, "+
        "or <a href=\"/verify.html\" style=\"color:#01236D;font-weight:700;\">enter your email</a> if you have already paid.");
    }
  }

  // Every AI request carries the signed access token. The endpoint verifies it
  // server-side, so editing localStorage no longer buys anyone anything.
  function aiHeaders(){
    var t="";
    try{ t=localStorage.getItem("bpd_access_token")||""; }catch(e){}
    var h={"Content-Type":"application/json"};
    if(t)h["Authorization"]="Bearer "+t;
    return h;
  }

  // A message the customer actually sees.
  //
  // Sixteen of the seventeen AI call sites read data.content straight off the
  // response. On a 402, 429 or 403 that threw a TypeError into a bare catch,
  // so the button pulsed, stopped, and said nothing whatsoever - which is the
  // state a customer reaches the moment their token is missing or expired.
  // Raising the message here rather than at each call site means even an empty
  // catch block cannot swallow it.
  function aiNotify(text, html){
    try{
      var id="bpd-ai-toast";
      var box=document.getElementById(id);
      if(!box){
        box=document.createElement("div");
        box.id=id;
        box.setAttribute("role","alert");
        box.style.cssText="position:fixed;left:50%;transform:translateX(-50%);bottom:24px;z-index:99999;"+
          "max-width:min(560px,calc(100vw - 32px));background:#FDEEEB;color:#B14A38;"+
          "border:1px solid #F2CFC7;border-radius:10px;padding:14px 44px 14px 16px;"+
          "font-family:system-ui,-apple-system,'Segoe UI',sans-serif;font-size:14.5px;line-height:1.55;"+
          "box-shadow:0 6px 24px rgba(1,35,109,0.18);";
        var x=document.createElement("button");
        x.textContent="\u00d7";
        x.setAttribute("aria-label","Dismiss");
        x.style.cssText="position:absolute;top:8px;right:10px;background:none;border:none;"+
          "font-size:20px;line-height:1;color:#B14A38;cursor:pointer;padding:2px 6px;";
        x.onclick=function(){ box.remove(); };
        box.appendChild(document.createElement("span"));
        box.appendChild(x);
        document.body.appendChild(box);
      }
      var span=box.firstChild;
      if(html)span.innerHTML=html; else span.textContent=text;
      clearTimeout(box.__t);
      box.__t=setTimeout(function(){ if(box.parentNode)box.remove(); },12000);
    }catch(e){}
  }

  // Every AI request goes through here, so every failure has an explanation.
  // Two Suggest buttons in step 2 are free to everyone, as a taster: the target
  // customer and the market opportunity. They are the two questions people
  // stall on first, and answering them is what shows the AI is worth paying for.
  //
  // The server has to agree - it is the actual gate - so a free call carries a
  // free_mode name that netlify/functions/anthropic.js allows without a token,
  // under a much tighter rate limit and a smaller token cap.
  var FREE_MODES={targetCust:1,marketSize:1,startFigures:1};

  // Pulls {error:{message}} out of a response body, when there is one worth
  // showing. Returns "" rather than a half-parsed fragment.
  function serverMessage(raw){
    try{
      var d=JSON.parse(raw||"");
      var m=d&&d.error&&d.error.message;
      return (typeof m==="string"&&m.trim())?m.trim():"";
    }catch(e){ return ""; }
  }

  // Only the starting-figures prompt ever told the model which currency the
  // business trades in. Every other prompt left it to guess, and it guessed:
  // a New Zealand business came back with its resources costed in pounds.
  // Stating it here rather than in twenty prompts means a prompt written
  // later cannot forget to, and the plan generator below uses it too.
  function withCurrency(payload){
    var sym=fdRef.current.currencySym||"$";
    var msgs=payload&&payload.messages;
    if(!msgs||!msgs.length)return payload;
    var last=msgs[msgs.length-1];
    if(!last||typeof last.content!=="string")return payload;
    var out=msgs.slice();
    out[out.length-1]=Object.assign({},last,{content:last.content+
      "\n\nCURRENCY: this business trades in "+sym+". Write every money amount with the "+sym+
      " symbol. Never use any other currency symbol, and do not name a different currency."});
    return Object.assign({},payload,{messages:out});
  }

  async function aiFetch(payload,freeMode){
    payload=withCurrency(payload);
    // Stop here rather than spending a round trip to be told 402. Every Suggest
    // button funnels through this one function, so the check belongs here and
    // not at twenty call sites.
    if(freeMode&&FREE_MODES[freeMode]){
      payload=Object.assign({},payload,{free_mode:freeMode});
      track("ai_suggest",{ai_kind:freeMode,ai_tier:"free"});
    }else if(!hasAi()){
      // Someone reached for a paid feature and was stopped. This is the
      // conversion moment, and the one event worth watching most closely.
      aiLockedNotice();
      track("ai_locked",{ai_state:aiAccess()});
      throw new Error("ai locked");
    }else{
      track("ai_suggest",{ai_kind:"paid",ai_tier:"paid"});
    }
    var res;
    try{
      res=await fetch("/api/anthropic",{method:"POST",headers:aiHeaders(),body:JSON.stringify(payload)});
    }catch(netErr){
      aiNotify("Could not reach the AI service. Check your internet connection and try again - your plan is saved on this device.");
      throw netErr;
    }
    if(!res.ok){
      // Read the body before branching, so the endpoint's own wording can be
      // used where it is more specific than ours.
      var rawBody="";
      try{ rawBody=await res.text(); }catch(e){}
      if(res.status===402){
        aiLockedNotice();
      } else if(res.status===429){
        // The server distinguishes "slow down" from "that is your free
        // allowance" and says so, including the price. Throwing that away and
        // showing "wait a few seconds" turned the conversion moment into a
        // button that looked broken and stayed broken for an hour.
        aiNotify(serverMessage(rawBody)||"That was a lot of requests at once. Wait a few seconds, then try again.");
      } else if(res.status===413){
        aiNotify("There is too much text in that section for the AI to read in one go. Shorten it a little and try again.");
      } else if(res.status===403){
        aiNotify("The AI service refused that request. If this keeps happening, email support@b-plandiy.com.");
      } else {
        aiNotify("The AI service is unavailable just now. Your plan is saved - please try again in a few minutes.");
      }
      throw new Error("ai request failed: "+res.status);
    }
    var data;
    try{ data=await res.json(); }
    catch(parseErr){
      aiNotify("The AI service sent back something unreadable. Please try again.");
      throw parseErr;
    }
    if(!data||!data.content){
      aiNotify("The AI had nothing to return that time. Please try again.");
      throw new Error("ai response had no content");
    }
    return data;
  }

  // Returns whether the write actually landed.
  //
  // This used to be a one-line try/catch with an empty handler, which meant a
  // full quota was indistinguishable from success across all ~90 call sites.
  // Once storage filled - a logo is held as a data URI in the same blob - every
  // keystroke silently failed while the screen looked completely normal, and
  // the customer only discovered it after closing the tab.
  //
  // Each save also carries a revision. Two tabs open on the same plan used to
  // overwrite each other without either showing anything; now the second tab
  // notices the stored revision has moved past its own and says so instead of
  // clobbering the work.
  // Total length of everything typed into the plan. Used only to tell a
  // started plan from an untouched one.
  function typedVolume(f){
    var n=0;
    for(var k in f){
      if(k.charAt(0)==="_")continue;
      var v=f[k];
      if(typeof v==="string")n+=v.trim().length;
    }
    return n;
  }

  // Deliberately vague past a week. A customer does not need the date, they
  // need to feel how long it has been.
  function backupAge(ms){
    if(!ms)return "never";
    var d=Math.floor((Date.now()-ms)/86400000);
    if(d<=0)return "today";
    if(d===1)return "yesterday";
    if(d<7)return d+" days ago";
    if(d<14)return "a week ago";
    return Math.floor(d/7)+" weeks ago";
  }

  // "2:47pm" - the form the saved note shows.
  function clockOf(ms){
    var d=new Date(ms);
    // A bare clock time from three days ago reads as three minutes ago.
    if(d.toDateString()!==new Date().toDateString()){
      var mo=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
      return d.getDate()+" "+mo[d.getMonth()];
    }
    var h=d.getHours();var m=d.getMinutes();
    var ap=h<12?"am":"pm";var h12=h%12;if(h12===0)h12=12;
    return h12+":"+(m<10?"0":"")+m+ap;
  }

  function saveToStorage(){
    try{
      saveRev.current=saveRev.current+1;
      var payload=Object.assign({},fdRef.current,{_rev:saveRev.current,_savedAt:Date.now()});
      localStorage.setItem(STORAGE_KEY,JSON.stringify(payload));
      // Kept in a ref, not state: the form inputs are uncontrolled on
      // purpose, and a setState here would re-render the whole app on
      // every keystroke. The timer below picks the value up. The one
      // state write is on the first save, so the note appears at once.
      var firstSave=!lastSavedRef.current;
      lastSavedRef.current=Date.now();
      if(firstSave)setSavedAt(clockOf(lastSavedRef.current));
      if(!seenNoteRef.current&&baseVolRef.current!==null&&
         typedVolume(fdRef.current)-baseVolRef.current>25){
        seenNoteRef.current=true;   // only ever once per browser
        setShowStorageNote(true);
      }
      if(saveBrokeRef.current){saveBrokeRef.current=false;setSaveBroke(false);}
      return true;
    }catch(e){
      if(!saveBrokeRef.current){saveBrokeRef.current=true;setSaveBroke(true);}
      return false;
    }
  }

  // Baseline for the explainer: how much had been typed when this session
  // started. Firing on an absolute volume would catch the fields that come
  // pre-filled, so the test is what THIS person has added since.
  useEffect(function(){
    try{ seenNoteRef.current=!!localStorage.getItem("bpd_seen_storage_note"); }catch(e){ seenNoteRef.current=true; }
    try{ setLastBackup(parseInt(localStorage.getItem("bpd_last_backup")||"0",10)||0); }catch(e){}
    // Pick the real time of the last save out of the stored plan, so the
    // note reads correctly from the moment the page opens rather than
    // waiting for the next keystroke.
    try{
      var stored=JSON.parse(localStorage.getItem(STORAGE_KEY)||"{}")||{};
      var at=stored._savedAt||0;
      if(at){ lastSavedRef.current=at; setSavedAt(clockOf(at)); }
      // Carry the revision counter forward across the reload. It used to
      // restart at zero every page load while the stored _rev kept
      // climbing, so the first focus event compared this session's 0
      // against weeks of saves and announced a change in another tab that
      // had never happened. It only stopped once you saved once.
      saveRev.current=stored._rev||0;
    }catch(e){}
    baseVolRef.current=typedVolume(fdRef.current);
  },[]);

  // Moves the saved clock on without the save itself re-rendering.
  // setSavedAt with an unchanged value is a no-op in React, so this costs a
  // comparison every ten seconds and re-renders only when the minute moves.
  useEffect(function(){
    var id=setInterval(function(){
      if(!lastSavedRef.current)return;
      var t=clockOf(lastSavedRef.current);
      setSavedAt(function(prev){return prev===t?prev:t;});
    },10000);
    return function(){clearInterval(id);};
  },[]);

  // Another tab has written since we last did. Checked on focus and on the
  // storage event rather than on every keystroke, which would cost a parse per
  // character.
  function checkForOtherTab(){
    try{
      var raw=localStorage.getItem(STORAGE_KEY);
      if(!raw)return;
      var rev=(JSON.parse(raw)||{})._rev||0;
      if(rev>saveRev.current)setStaleTab(true);
    }catch(e){}
  }

  // Analytics.
  //
  // Counts and structure only - never a figure, a business name, an email or a
  // word the customer typed. The site tells people their plan stays on their
  // own device, and shipping their content to Google would make that untrue.
  // Every call is wrapped: an ad-blocker removing gtag must never break the app.
  var STEP_NAMES=["details","market","strategy","how","finances"];
  // STEP_NAMES goes to analytics; these are what the tracker and the Back and
  // Next buttons show, so the words on the buttons match the dots above them.
  var STEP_LABELS=["Details","Market","Strategy","How","Finances"];
  function track(name,params){
    try{
      if(typeof gtag!=="function")return;
      gtag("event",name,params||{});
    }catch(e){}
  }

  function setStepAndSave(n){
    setStep(n);
    setQStep(0);
    try{localStorage.setItem("bpg_step",String(n));}catch(e){}
    // The single most useful event in the app: how far down the five steps
    // people actually get before they stop.
    track("step_view",{step_number:n+1,step_name:STEP_NAMES[n]||("step"+(n+1))});
    window.scrollTo(0,0);
  }

  // Question-level funnel. step_view only says which of the five steps someone
  // reached; this says which question they are on, which is the resolution that
  // matters inside Finances (fourteen questions, and the tax ones are where
  // people are most likely to stop). Driven off the position state rather than
  // the Next button, so jumping, going Back and the segmented control all count.
  // Ids and indexes only - no answers, no figures.
  var lastQRef=useRef("");
  useEffect(function(){
    var qid,qidx,qtotal,where;
    if(step===4){
      if(finMode!=="guided")return;          // all-at-once has no questions to walk
      var ff=finFlow();
      if(!ff.length)return;
      qidx=Math.min(finStep,ff.length-1);
      qid=(ff[qidx]||{}).id; qtotal=ff.length; where="finances";
    }else{
      var sf=stepFlow(step);
      if(!sf.length)return;
      qidx=Math.min(qStep,sf.length-1);
      qid=(sf[qidx]||{}).id; qtotal=sf.length; where=STEP_NAMES[step]||("step"+(step+1));
    }
    if(!qid)return;
    var key=where+":"+qid;
    if(lastQRef.current===key)return;        // re-renders must not re-fire
    lastQRef.current=key;
    track("question_view",{
      step_number:step+1,
      step_name:where,
      question_id:qid,
      question_number:qidx+1,
      questions_in_step:qtotal
    });
  },[step,qStep,finStep,finMode,finDetail]);

  // Cross-tab detection. The storage event fires in the OTHER tabs when one
  // writes, and the focus check catches the case where a tab was in the
  // background and missed it.
  useEffect(function(){
    function onStore(e){ if(!e||e.key===STORAGE_KEY)checkForOtherTab(); }
    window.addEventListener("storage",onStore);
    window.addEventListener("focus",checkForOtherTab);
    return function(){
      window.removeEventListener("storage",onStore);
      window.removeEventListener("focus",checkForOtherTab);
    };
  },[]);

  var refreshLive=useCallback(function(){setLiveRows(calcCashflow(fdRef.current));},[]);

  function RT(id,ph,rows,label){
    return (<div>
      <textarea rows={1} ref={growRef} onInput={growOn} key={id+"-"+(voiceVer[id]||0)} aria-label={fieldLabel(id,label)} autoComplete="off" autoCorrect="off" autoCapitalize="off" name={id} id={"field-"+id} style={ta(rows||2)} defaultValue={fdRef.current[id]||""} placeholder={ph} onChange={function(e){fdRef.current[id]=e.target.value;saveToStorage();}}/>
      {VoiceTools(id)}
    </div>);
  }
  // Accessible names.
  //
  // Every question in this app is a styled div sitting above its input, which
  // looks like a label and is not one: a screen reader announced the
  // placeholder instead, so "Business name" was heard as "e.g. Flowly Ltd" -
  // and once the customer typed, even that went away. The twelve selects had
  // no name at all, which made the Month and Year dropdowns indistinguishable.
  //
  // fieldLabel() lets the call site pass the question text through to
  // aria-label. Where it is not supplied we fall back to the id, prettified,
  // which is still better than nothing.
  function fieldLabel(id,label){
    if(label)return label;
    return String(id||"").replace(/([A-Z])/g," $1").replace(/^./,function(c){return c.toUpperCase();}).trim();
  }
  function R(id,ph,label){
    return <input key={id} aria-label={fieldLabel(id,label)} autoComplete="off" autoCorrect="off" autoCapitalize="off" name={id} id={"field-"+id} style={inp} defaultValue={fdRef.current[id]||""} placeholder={ph} onChange={function(e){fdRef.current[id]=e.target.value;saveToStorage();}}/>;
  }
  function RS(id,opts,label){
    return <select aria-label={fieldLabel(id,label)} id={"field-"+id} name={id} style={sel} defaultValue={fdRef.current[id]||opts[0]} onChange={function(e){fdRef.current[id]=e.target.value;saveToStorage();if(id==="stage")syncTradingFromStage();}}>
      {opts.map(function(o){return <option key={o} value={o}>{o}</option>;})}</select>;
  }

  // Most grids store their months under the same key as the single amount, but
  // a few differ: monthly units are typed into month1Units, and the other-income
  // months are prefixed otherRevM.
  function flatKeyFor(key){ return key==="monthlyUnits"?"month1Units":key; }
  function monthPrefixFor(key){
    var map={monthlyUnits:"monthlyUnitsM",avgPrice:"avgPriceM",avgCost:"avgCostM",otherRevenue:"otherRevM"};
    return map[key]||(key+"M");
  }

  // Amounts that happen once rather than every month.
  var ONE_OFF_KEYS={needCapital:1,capLoan:1,capOnAssets:1,capOnStock:1};

  // A money box that can become twelve money boxes.
  function MoneyField(props){
    var k=props.k;
    return (<div>
      {gridChecks[k]
        ? <MonthGrid key={k+"-grid-"+avgSalesVer} keyPrefix={k+"M"} storeKey={k} fdRef={fdRef}
            onUpdate={function(){saveToStorage();refreshLive();}} GREEN={GREEN} inp={inp} btnSm={btnSm}/>
        : <input key={props.inputKey||(k+"-"+avgSalesVer)} style={props.style||inp}
            defaultValue={fdRef.current[k]||""} placeholder={props.ph}
            onChange={function(e){fdRef.current[k]=e.target.value;saveToStorage();refreshLive();}}/>}
      <div style={{display:"flex",alignItems:"center",gap:7,marginTop:5}}>
        <input type="checkbox" id={"chkm_"+k} checked={!!gridChecks[k]}
          onChange={function(){toggleGrid(k);}}
          style={{width:13,height:13,cursor:"pointer",accentColor:GREEN}}/>
        <label htmlFor={"chkm_"+k} style={{fontSize:12,color:"#5A6C7E",cursor:"pointer"}}>
          {props.label||"Spread it across the months"}
        </label>
      </div>
    </div>);
  }

  function toggleGrid(key){
    var turningOn=!gridChecks[key];
    var flatK=flatKeyFor(key), pre=monthPrefixFor(key);

    if(turningOn){
      // Seed the twelve boxes from the amount already entered. Without this the
      // grid opened empty while the forecast carried on using the single figure
      // - boxes showing nothing under a 12-month total that was not zero.
      var cur=String(fdRef.current[flatK]||"");
      if(cur&&cur.indexOf("M")<0){
        var v=parseFloat(cur.replace(/[^0-9.-]/g,""));
        if(!isNaN(v)){
          // A one-off amount belongs in month 1 and nowhere else. Spreading
          // 25,000 of funding across twelve boxes would be 300,000.
          if(ONE_OFF_KEYS[key]){
            fdRef.current[pre+1]=String(v);
            for(var z=2;z<=12;z++)fdRef.current[pre+z]="";
            fdRef.current[key]="M1:"+v;
          } else {
            for(var m=1;m<=12;m++)fdRef.current[pre+m]=String(v);
            fdRef.current[key]=Array.from({length:12},function(_,i){return "M"+(i+1)+":"+v;}).join(",");
          }
        }
      }
    } else {
      // Collapse back to one amount, so the single box shows a number rather
      // than the raw "M1:13,M2:13,..." string and the forecast matches it.
      var stored=String(fdRef.current[key]||"");
      if(stored.indexOf("M")>=0){
        var first=parseMonthly(stored,0)[0]||0;
        var flat=first?String(first):"";
        fdRef.current[flatK]=flat;
        if(flatK!==key)fdRef.current[key]="";
        for(var d=1;d<=12;d++)fdRef.current[pre+d]="";
      }
    }

    fdRef.current[key+"_monthly"]=turningOn?"1":"";
    setGridChecks(function(prev){var n=Object.assign({},prev);n[key]=turningOn;return n;});
    saveToStorage();
    refreshLive();
    setAvgSalesVer(function(v){return v+1;});
  }


  function setGoalsAndSave(arr){
    setGoals(arr);
    arr.forEach(function(v,i){fdRef.current["goal"+(i+1)]=v;});
    saveToStorage();
  }
  function setLegalAndSave(v){
    setLegalStatus(v);
    fdRef.current.legalStatus=v;
    saveToStorage();
  }

  async function suggestGoals(mode,note){
    setGoalLoading(true);
    (function(){var was=goals.slice();stashAI("goals",function(){setGoalsAndSave(was);});})();
    try{
      var prompt="Based on this business SWOT analysis, suggest 5 specific, measurable goals that maximise strengths and opportunities and address weaknesses and threats (one per line, no numbering or bullets, 10-20 words each):\n"+
        "Business: "+(fdRef.current.bizName||"")+" - "+(fdRef.current.description||fdRef.current.history||"")+"\nProblem solved / gap in the market: "+(fdRef.current.problem||"not specified")+"\n"+
        "Position statement: "+(fdRef.current.position||"not specified")+"\n"+
        "Strengths: "+(fdRef.current.swotS||"")+"\n"+
        "Weaknesses: "+(fdRef.current.swotW||"")+"\n"+
        "Opportunities: "+(fdRef.current.swotO||"")+"\n"+
        "Threats: "+(fdRef.current.swotT||"");
      prompt+=revisionNote(mode,goals.filter(Boolean).join("\n"),note);
      prompt+=AI_WRITE_RULES;
      var data=await aiFetch({max_tokens:700,messages:[{role:"user",content:prompt}]});
      var text=aiText(data);
      var lines=text.split("\n").filter(function(l){return l.trim();}).slice(0,5);
      var newGoals=goals.map(function(g,i){return g||(lines[i]||"");});
      setGoalsAndSave(newGoals);
    }catch(e){}
    setGoalLoading(false);
  }

  async function suggestSWOT(mode,note){
    setGoalLoading(true);
    (function(){var was={S:fdRef.current.swotS||"",W:fdRef.current.swotW||"",O:fdRef.current.swotO||"",T:fdRef.current.swotT||""};stashAI("swot",function(){fdRef.current.swotS=was.S;fdRef.current.swotW=was.W;fdRef.current.swotO=was.O;fdRef.current.swotT=was.T;saveToStorage();setSwotVersion(function(v){return v+1;});});})();
    setSwotVersion(function(v){return v+1;});
    var prompt="Write a SWOT analysis for this business. Return ONLY the four sections in this exact format:\nStrengths: [3-4 points, comma separated]\nWeaknesses: [3-4 points, comma separated]\nOpportunities: [3-4 points, comma separated]\nThreats: [3-4 points, comma separated]\n\nBusiness: "+(fdRef.current.bizName||"")+" - "+(fdRef.current.description||fdRef.current.history||"")+"\nProblem solved / gap in the market: "+(fdRef.current.problem||"not specified")+"\nIndustry: "+(fdRef.current.industry||"")+"\nStage: "+(fdRef.current.stage||"")+"\nTeam: "+(fdRef.current.team||"")+"\nCompetitors: "+(fdRef.current.competitors||"")+"\nTarget market: "+(fdRef.current.targetCust||"")+"\nPosition statement: "+(fdRef.current.position||"not specified");
    prompt+=revisionNote(mode,["Strengths: "+(fdRef.current.swotS||""),"Weaknesses: "+(fdRef.current.swotW||""),"Opportunities: "+(fdRef.current.swotO||""),"Threats: "+(fdRef.current.swotT||"")].join("\n"),note);
    try{
      prompt+=AI_WRITE_RULES;
      var data=await aiFetch({max_tokens:900,messages:[{role:"user",content:prompt}]});
      var text=aiText(data);
      var sMatch=text.match(/Strengths:\s*(.+)/i);
      var wMatch=text.match(/Weaknesses:\s*(.+)/i);
      var oMatch=text.match(/Opportunities:\s*(.+)/i);
      var tMatch=text.match(/Threats:\s*(.+)/i);
      if(sMatch)fdRef.current.swotS=sMatch[1].trim();
      if(wMatch)fdRef.current.swotW=wMatch[1].trim();
      if(oMatch)fdRef.current.swotO=oMatch[1].trim();
      if(tMatch)fdRef.current.swotT=tMatch[1].trim();
      saveToStorage();
      setSwotVersion(function(v){return v+1;});
    }catch(e){}
    setGoalLoading(false);
  }

  // Reads every goal together with its How and Resources, so the estimate is
  // grounded in what the user actually plans to do rather than guessed.
  // Appended when the user asks to revise an existing suggestion. Sending the
  // current answer back matters - without it the model tends to return
  // something almost identical.
  var reviseOpenState=useState("");var reviseOpen=reviseOpenState[0];var setReviseOpen=reviseOpenState[1];
  // Suggest with AI, Reword and Rethink all overwrite the field outright, which
  // takes any hand-editing with them. Before each one runs we stash a closure
  // that puts the previous text back, so there is always a way out. Held per
  // field, keyed by the same id ReviseButtons already uses.
  var aiPrevState=useState({});var aiPrev=aiPrevState[0];var setAiPrev=aiPrevState[1];
  function stashAI(key,restoreFn){
    setAiPrev(function(p){var n=Object.assign({},p);n[key]=restoreFn;return n;});
  }
  function runRestore(key){
    var fn=aiPrev[key];
    if(typeof fn!=="function")return;
    fn();
    setAiPrev(function(p){var n=Object.assign({},p);delete n[key];return n;});
  }
  var reviseNoteState=useState("");var reviseNote2=reviseNoteState[0];var setReviseNote2=reviseNoteState[1];
  var reviseBtn={fontFamily:"inherit",fontSize:13,fontWeight:600,padding:"6px 12px",borderRadius:6,border:"1px solid #D0B16F",background:"none",color:"#01236D",cursor:"pointer",marginLeft:8};
  // Only offered once there is an answer to revise.
  function ReviseButtons(props){
    if(!props.has||props.loading)return null;
    var open=reviseOpen===props.id;
    return (
      <span>
        <button style={reviseBtn} title="Same points, different wording" onClick={function(){setReviseOpen("");props.run("reword");}}>Reword</button>
        <button style={reviseBtn} title="Different points, optionally with a steer" onClick={function(){setReviseNote2("");setReviseOpen(open?"":props.id);}}>Rethink</button>
        {typeof aiPrev[props.id]==="function"&&(
          <button style={Object.assign({},reviseBtn,{borderColor:"#E3E8F0",color:"#5A6C7E"})}
            title="Put back what was here before the last suggestion"
            onClick={function(){setReviseOpen("");runRestore(props.id);}}>Undo</button>
        )}
        {open&&(
          <div style={{marginTop:8,background:"#EAF0F9",border:"1px solid #E3E8F0",borderRadius:6,padding:"10px 12px"}}>
            <div style={{fontSize:13,color:"#29384A",marginBottom:6}}>What should it focus on? Leave blank for a fresh take.</div>
            <input style={Object.assign({},inp,{fontSize:13})} placeholder="e.g. focus on online competitors, or on the Auckland market"
              value={reviseNote2} onChange={function(e){setReviseNote2(e.target.value);}}
              onKeyDown={function(e){ if(e.key==="Enter"){ setReviseOpen(""); props.run("rethink",reviseNote2); } }}/>
            <div style={{display:"flex",gap:8,marginTop:8}}>
              <button style={Object.assign({},reviseBtn,{marginLeft:0,background:"#01236D",color:"#fff",border:"none"})}
                onClick={function(){setReviseOpen("");props.run("rethink",reviseNote2);}}>Rethink it</button>
              <button style={Object.assign({},reviseBtn,{marginLeft:0})} onClick={function(){setReviseOpen("");}}>Cancel</button>
            </div>
          </div>
        )}
      </span>
    );
  }

  // Cost, price and salary suggestions should reflect where the business
  // actually trades, not a country baked into the prompt. Step 1 already asks
  // for this. Falls back to New Zealand, which is who the app is aimed at, when
  // the field is blank.
  function bizLocation(){
    var l=String(fdRef.current.locations||"").trim();
    return l||"New Zealand";
  }

  function revisionNote(mode,current,note){
    if(!mode||!current||!String(current).trim())return "";
    var cur="\n\nTHE CURRENT ANSWER IS:\n"+String(current).trim()+"\n\n";
    if(mode==="reword"){
      return cur+"Keep the same substance, facts and figures, but rewrite it in different words with a different sentence structure. Do not repeat the phrasing above.";
    }
    var out=cur+"Take a genuinely different angle. Raise different points from those above rather than restating them differently.";
    if(note&&String(note).trim()){
      out+="\n\nThe user has asked you to focus on this in particular:\n"+String(note).trim()+"\nTreat that as the main steer for the new answer.";
    }
    return out;
  }

  function goalsContextForEstimate(){
    var out=[];
    for(var i=0;i<6;i++){
      var g=goals[i];
      if(!g)continue;
      out.push((i+1)+". GOAL: "+g+
        "\n   HOW: "+(fdRef.current["goalHow"+(i+1)]||"not specified")+
        "\n   RESOURCES NEEDED: "+(fdRef.current["goalRes"+(i+1)]||"not specified"));
    }
    return out.length?out.join("\n"):"No goals have been entered yet.";
  }

  // Reads the actual forecast rather than the raw inputs, so the advice reflects
  // what the cashflow is really doing - including months where cash runs out.
  // The figure the user actually typed on the Details tab. parseMonthly returns
  // twelve copies of a single value, or the twelve entered amounts when the
  // monthly grid is open, so averaging works for both cases.
  function enteredAvg(key){
    var raw=fdRef.current[key];
    if(raw===undefined||raw===null||raw==="")return 0;
    var arr=parseMonthly(raw,0);
    var used=arr.filter(function(v){return v!==0;});
    if(!used.length)return 0;
    return used.reduce(function(a,b){return a+b;},0)/used.length;
  }

  async function suggestBreakeven(){
    setBkLoading(true);
    setBkText("");
    var rows=liveRows||[];
    if(!rows.length){setBkLoading(false);return;}
    var sum=function(pick){return rows.reduce(function(s,r){return s+(pick(r)||0);},0);};
    var rev=sum(function(r){return r.revenue;});
    var cogs=sum(function(r){return r.cogs;});
    var exp=sum(function(r){return r.totalExpenses;});
    var np=sum(function(r){return r.netProfit;});
    var units=sum(function(r){return r.units;});
    var price=units?(sum(function(r){return r.revProducts;})/units):0;
    var unitCost=units?(cogs/units):0;
    var closing=rows[rows.length-1].closingBalance||0;
    var low=rows[0],lowV=rows[0].closingBalance||0;
    rows.forEach(function(r){if((r.closingBalance||0)<lowV){lowV=r.closingBalance||0;low=r;}});
    // Biggest expense lines, so suggestions target real costs
    var byCat={};
    rows.forEach(function(r){
      if(!r.expDetail)return;
      Object.keys(r.expDetail).forEach(function(k){byCat[k]=(byCat[k]||0)+(r.expDetail[k]||0);});
    });
    var top=Object.keys(byCat).filter(function(k){return byCat[k]>0;})
      .sort(function(a,b){return byCat[b]-byCat[a];}).slice(0,5)
      .map(function(k){
        var m=expCats.filter(function(e){return e.id===k;})[0];
        return (m?m.l:k)+": $"+Math.round(byCat[k]).toLocaleString();
      }).join("; ")||"none entered";

    var contribution=price-unitCost;
    // Worked out exactly as the Breakeven card on screen does, so the question
    // asked matches the number the owner is looking at.
    var beUnits=contribution>0?Math.ceil(exp/contribution):null;
    var above=beUnits!==null&&units>=beUnits;
    // A business already past breakeven does not need telling how to reach it.
    // Asked the old question it got the standard sell-more-spend-less answer,
    // which is noise when the forecast already works. The useful question
    // there is the opposite one: how much room is there before it stops
    // working.
    var headUnits=above?Math.round(units-beUnits):0;
    var headPct=above&&units>0?Math.round((units-beUnits)/units*100):0;
    var prompt=(above
      ?("This business has a 12-month forecast that already breaks even and makes a profit. "+
        "Do NOT suggest ways to reach breakeven and do NOT give generic advice about selling more or cutting costs. "+
        "Explain how much room it has before it stops breaking even, and where that room is thin, using the figures below.\n\n")
      :("This business has a 12-month forecast that does not break even. "+
        "Explain in practical terms how it could reach breakeven, using the figures below.\n\n"))+
      "Business: "+(fdRef.current.bizName||"")+" in "+(fdRef.current.industry||"")+"\n"+
      "12-MONTH FORECAST\n"+
      "Revenue: $"+Math.round(rev).toLocaleString()+"\n"+
      "Cost of sales: $"+Math.round(cogs).toLocaleString()+"\n"+
      "Expenses: $"+Math.round(exp).toLocaleString()+"\n"+
      "Net profit: $"+Math.round(np).toLocaleString()+"\n"+
      "Units sold: "+Math.round(units).toLocaleString()+"\n"+
      "Average price per unit: $"+price.toFixed(2)+"\n"+
      "Average cost per unit: $"+unitCost.toFixed(2)+"\n"+
      "Contribution per unit: $"+contribution.toFixed(2)+"\n"+
      "Closing bank balance: $"+Math.round(closing).toLocaleString()+"\n"+
      "Lowest bank balance: $"+Math.round(lowV).toLocaleString()+" in "+(low.month||"")+"\n"+
      "Largest expense lines: "+top+"\n"+
      (beUnits!==null?("Breakeven volume: "+beUnits.toLocaleString()+" units a year.\n"):"")+
      (above?("Sales could fall by "+headUnits.toLocaleString()+" units ("+headPct+"%) before this business stops breaking even.\n"+
              "Expenses could rise by $"+Math.round(np).toLocaleString()+" a year before the same thing happens.\n"):"")+
      "\n"+
      (above
        ?("Give 3 or 4 short points, each on its own line starting with a dash, every one carrying a real number from the figures above:\n"+
          "- how far sales could fall, in units and in percent, before it stops breaking even\n"+
          "- how much costs could rise before the same happens\n"+
          "- what the lowest bank balance month means for whether the profit is actually available\n"+
          "- the one figure in this forecast that would hurt most if it moved the wrong way, and by how much it could move\n"+
          "Say plainly if the margin of safety is thin. Do not congratulate, and do not suggest growth.\n")
        :("Give 3 or 4 specific options, each on its own line starting with a dash. Every option must contain a real number worked out from the figures above - for example how many more units, what price rise, or which cost to cut and by how much.\n"+
          "Where the contribution per unit is zero or negative, say so plainly first, because no volume of sales will reach breakeven until that is fixed.\n"))+
      "Be realistic for a small business in "+bizLocation()+". No preamble, no closing summary, under 160 words.";
    try{
      prompt+=AI_FIGURE_RULES;
      var data=await aiFetch({max_tokens:400,messages:[{role:"user",content:prompt}]});
      if(data.content)setBkText(aiText(data));
    }catch(e){ setBkText("Could not get suggestions just now. Please try again."); }
    setBkLoading(false);
  }

  // When each goal's extra sales start landing, and how long they take to build.
  // The goal's own wording, its how and its resources are what decide this - a
  // second hire sells sooner than a second site - so the model is given all
  // three rather than being asked to guess from the goal's title.
  async function suggestGoalSalesTiming(){
    setGstLoad(true);
    setGstNote("");
    var m=goalSalesMap();
    var exp=goalExpMap();
    function catLabel(id){
      var c=expCats.filter(function(e){return e.id===id;})[0];
      return c?c.l:id;
    }
    function hasCost(k){ return !!((exp[k]||{}).id)&&parseFloat((exp[k]||{}).amt)>0; }
    // A goal with a cost and no extra sales still has timing worth setting, so
    // the list is both sides, not just the ones that sell.
    var live=Object.keys(Object.assign({},m,exp))
      .filter(function(k){return parseFloat((m[k]||{}).units)>0||hasCost(k);})
      .filter(function(k){return !!String(goals[parseInt(k)]||"").trim();})
      .sort(function(a,b){return parseInt(a)-parseInt(b);});
    if(!live.length){ setGstLoad(false); return; }
    var lines=live.map(function(k){
      var gi=parseInt(k);
      var u=parseFloat((m[k]||{}).units)||0;
      return "GOAL "+(gi+1)+": "+String(goals[gi]||"").trim()+
        "\n   EXTRA UNITS A YEAR ONCE RUNNING: "+(u?String(u):"none - this goal does not add sales")+
        (hasCost(k)?("\n   ITS COST: "+fmt(parseFloat(exp[k].amt))+" a year of "+catLabel(exp[k].id)):
                    "\n   ITS COST: none entered")+
        "\n   HOW: "+(fdRef.current["goalHow"+(gi+1)]||"not specified")+
        "\n   RESOURCES NEEDED: "+(fdRef.current["goalRes"+(gi+1)]||"not specified");
    }).join("\n");
    var m1=cfMonthNum();
    var prompt="For each goal below, say WHEN its extra sales start landing in a 12-month "+
      "cashflow forecast, and how many months they take to build up to full rate.\n\n"+
      "Business: "+(fdRef.current.bizName||"this business")+" in "+(fdRef.current.industry||"not specified")+"\n"+
      "Location(s): "+bizLocation()+"\n"+
      "What it does: "+(fdRef.current.description||fdRef.current.history||"not specified")+"\n"+
      (m1?("Month 1 of the forecast is "+SEAS_LONG[m1-1]+".\n"):"")+
      "\n"+lines+"\n\n"+
      "Rules:\n"+
      "- COST is the month that goal\u2019s spending starts, 1 to 12. Give it only for a goal with a cost entered.\n"+
      "- START is the first month any extra sales from that goal are in the bank, 1 to 12. "+
      "Almost nothing starts in month 1: the work has to be done first. START must never be EARLIER than COST - you pay before you earn.\n"+
      "- BUILD is how many months to reach the full rate, 1 to 12. Something that needs a reputation, referrals or search ranking builds slowly; a new product on an existing shelf builds fast.\n"+
      "- For a goal that adds no sales, give COST only and START 12 BUILD 1.\n"+
      "- Be conservative for a one-person business in "+bizLocation()+".\n"+
      "- A goal whose sales cannot realistically start inside the year should be given START 12.\n\n"+
      "Reply with ONLY one line per goal, in exactly this form and nothing else:\n"+
      "GOAL N: cost=2 start=4 build=3 | [max 12 words on why]";
    try{
      prompt+=AI_FIGURE_RULES;
      var data=await aiFetch({max_tokens:300,messages:[{role:"user",content:prompt}]});
      var text=(data.content||[]).map(function(x){return x.text||"";}).join("");
      var map=goalSalesMap(), emap=goalExpMap(), hits=0, chits=0, whys=[];
      text.split("\n").forEach(function(line){
        var gm=line.match(/goal\s*(\d+)\b/i);
        if(!gm)return;
        var gi=parseInt(gm[1],10)-1;
        if(!(gi>=0&&gi<24))return;
        var sm=line.match(/\bstart\s*=?\s*(\d{1,2})\b/i);
        var bm=line.match(/\bbuild\s*=?\s*(\d{1,2})\b/i);
        var cm=line.match(/\bcost\s*=?\s*(\d{1,2})\b/i);
        var wm2=line.match(/\|\s*(.+)$/);
        var cst=cm?parseInt(cm[1],10):NaN;
        var st=sm?parseInt(sm[1],10):NaN;
        // The cost cannot start after the sales it pays for.
        if(cst>=1&&cst<=12&&st>=1&&st<=12&&cst>st)cst=st;
        if(cst>=1&&cst<=12&&emap[gi]&&emap[gi].id&&parseFloat(emap[gi].amt)>0){
          emap[gi]={id:emap[gi].id,amt:emap[gi].amt,start:(cst>1?String(cst):"")};
          chits++;
        }
        if(st>=1&&st<=12&&map[gi]&&parseFloat(map[gi].units)>0){
          var bd=bm?parseInt(bm[1],10):1;
          if(!(bd>=1&&bd<=12))bd=1;
          bd=Math.min(bd,13-st);   // a build cannot run past month 12
          map[gi]={units:map[gi].units,start:String(st),build:String(bd)};
          hits++;
        }
        if((hits||chits)&&wm2&&wm2[1].trim())whys.push("Goal "+(gi+1)+": "+wm2[1].trim().replace(/\s+/g," "));
      });
      if(hits||chits){
        if(hits){
          fdRef.current.goalSalesTimed="1";
          writeGoalSales(map,true);
        }
        if(chits)writeGoalExp(emap,true);
        setGstNote(whys.join(" \u00b7 ").slice(0,400));
        track("goal_timing_ai",{goals_timed:hits+chits});
      }else{
        setGstNote("The suggestion came back in a form we could not read. Try again, or set the months yourself.");
      }
    }catch(e){
      if(String(e&&e.message)!=="ai locked"){
        setGstNote("Could not get a suggestion just now. Try again in a moment.");
      }
    }
    setGstLoad(false);
  }

  async function suggestGoalSales(){
    setGsLoading(true);
    var list=goals.map(function(g,i){return g?("Goal "+(i+1)+": "+g):"";}).filter(Boolean).join("\n")||"No goals entered.";
    var prompt="For each goal below, estimate how many ADDITIONAL sales units it will deliver over the next 12 months.\n\n"+
      "Business: "+(fdRef.current.bizName||"")+" in "+(fdRef.current.industry||"")+"\n"+
      "Current monthly sales units: "+(fdRef.current.avgSales||fdRef.current.month1Units||"not specified")+"\n"+
      "Average sale price: "+(fdRef.current.avgPrice||"not specified")+"\n"+
      "Target customer: "+(fdRef.current.targetCust||"not specified")+"\n\n"+
      "GOALS, HOW THEY WILL BE ACHIEVED, AND RESOURCES NEEDED:\n"+goalsContextForEstimate()+"\n\n"+
      "Judge each goal on its own merits and be conservative for a small business. A goal that does not directly drive sales should be 0.\n"+
      "Reply with ONLY one line per goal in the form Goal N = units, digits only, no words, no commas.\n"+
      "Example:\nGoal 1 = 180\nGoal 2 = 0\nGoal 3 = 60\n\nThe goals are:\n"+list;
    try{
      prompt+=AI_FIGURE_RULES;
      var data=await aiFetch({max_tokens:200,messages:[{role:"user",content:prompt}]});
      if(data.content){
        var text=data.content.map(function(x){return x.text||"";}).join("");
        var map={};
        text.split("\n").forEach(function(line){
          var m=line.match(/goal\s*(\d+)\s*[=:]\s*[^\d-]*([\d,]+)/i);
          if(!m)return;
          var gi=parseInt(m[1])-1;
          if(gi>=0&&gi<6&&goals[gi])map[gi]=m[2].replace(/,/g,"");
        });
        if(Object.keys(map).length){
          // Remembered so the health check knows these came from us. It used
          // to read our own suggestion back and call the growth extraordinary.
          fdRef.current.goalSalesFromAI="1";
          writeGoalSales(map,true);
        }
      }
    }catch(e){}
    setGsLoading(false);
  }

  async function suggestGoalExpenses(){
    setGeLoading(true);
    var catList=expCats.map(function(e){return e.l;}).join(", ");
    var list=goals.map(function(g,i){return g?("Goal "+(i+1)+": "+g):"";}).filter(Boolean).join("\n")||"No goals entered.";
    var prompt="For each goal below, say which ONE expense category will increase to deliver it, and by how much in total over the next 12 months.\n\n"+
      "Business: "+(fdRef.current.bizName||"")+" in "+(fdRef.current.industry||"")+"\n"+
      "Location: "+(fdRef.current.locations||"")+"\n"+
      "Team now: "+(fdRef.current.execTeam||fdRef.current.team||"not specified")+"\n"+
      "Planned new hires: "+(fdRef.current.execTeamNew||"none stated")+"\n"+
      "Planned marketing: "+(fdRef.current.execMkt||"none stated")+"\n\n"+
      "GOALS, HOW THEY WILL BE ACHIEVED, AND RESOURCES NEEDED:\n"+goalsContextForEstimate()+"\n\n"+
      "Choose only from these categories: "+catList+"\n"+
      "Base the amount on the RESOURCES NEEDED for that goal. Use realistic costs for "+bizLocation()+" and be conservative for a small business.\n"+
      "If a goal adds no cost, use None = 0.\n"+
      "Reply with ONLY one line per goal in the form Goal N = Category = amount. Digits only for the amount, no dollar sign, no commas.\n"+
      "Example:\nGoal 1 = Marketing = 6000\nGoal 2 = None = 0\nGoal 3 = Team = 12000\n\nThe goals are:\n"+list;
    try{
      prompt+=AI_FIGURE_RULES;
      var data=await aiFetch({max_tokens:250,messages:[{role:"user",content:prompt}]});
      if(data.content){
        var text=data.content.map(function(x){return x.text||"";}).join("");
        var map={};
        text.split("\n").forEach(function(line){
          var m=line.match(/goal\s*(\d+)\s*[=:]\s*([^=:]+)[=:]\s*[^\d-]*([\d,]+)/i);
          if(!m)return;
          var gi=parseInt(m[1])-1;
          if(gi<0||gi>=6||!goals[gi])return;
          var name=m[2].replace(/[^a-z ]/gi,"").trim().toLowerCase();
          var amt=m[3].replace(/,/g,"");
          if(name==="none"||amt==="0"){map[gi]={id:"",amt:""};return;}
          var cat=expCats.filter(function(e){return e.l.toLowerCase()===name;})[0];
          if(!cat)cat=expCats.filter(function(e){return e.l.toLowerCase().indexOf(name)>=0||name.indexOf(e.l.toLowerCase())>=0;})[0];
          if(cat)map[gi]={id:cat.id,amt:amt};
        });
        if(Object.keys(map).length)writeGoalExp(map,true);
      }
    }catch(e){}
    setGeLoading(false);
  }

  async function suggestMarketSize(mode,note){
    setMsLoading(true);
    (function(){var was=fdRef.current.marketSize||"";stashAI("ms",function(){fdRef.current.marketSize=was;saveToStorage();setMsVersion(function(v){return v+1;});});})();
    setMsVersion(function(v){return v+1;});
    // This asked for "2-3 sentences, include numbers/sources where possible"
    // on a 300-token cap, and got six sentences, a markdown heading and two
    // invented-looking citations - cut off mid-word. Three separate faults:
    // a length the model ignored, markdown going straight into a document,
    // and an open invitation to credit a figure to a report that may not
    // exist, in the one section a lender is most likely to check.
    var prompt="Write the market size section of this business's plan.\n\n"+
      "Business: "+(fdRef.current.bizName||"")+" in "+(fdRef.current.industry||"")+"\n"+
      "Location: "+(fdRef.current.locations||"")+"\n"+
      "Target customer: "+(fdRef.current.targetCust||"")+"\n"+
      (fdRef.current.description?("What the business does: "+fdRef.current.description+"\n"):"")+
      (fdRef.current.sells?("Sells: "+fdRef.current.sells+"\n"):"")+
      "\nWork from the catchment inwards: how many people or businesses are in the area it serves, "+
      "how big the market for what it sells is, and what share of that an operation of this size could "+
      "realistically reach. Be realistic for a small operator rather than quoting the whole industry.\n"+
      "Length: as long as it needs to be and no longer. A market you can put real figures behind deserves "+
      "more than one you cannot, so let the business and the market decide. Do not pad to fill space, and "+
      "do not drop a figure that matters in order to be brief. Past about 250 words you are padding.\n"+
      "Plain prose in full sentences. No headings, no bullet points, no bold, no markdown of any kind - "+
      "this text goes straight into a document.\n"+
      "Use figures you are confident of, and say plainly when one is an estimate - roughly, in the order of, "+
      "somewhere near. NEVER attach a named source, a report title, a survey or a year to a figure unless "+
      "you are certain that source really says it. An invented citation is far worse than no citation, and "+
      "this is the section a lender checks. Give the number on its own rather than crediting it to something "+
      "you are not sure of.";
    prompt+=revisionNote(mode,fdRef.current.marketSize,note);
    try{
      // Generous, because the length is now the model's judgement rather than
      // a sentence count. It caps runaway output; it does not spend anything
      // a shorter answer would not.
      var data=await aiFetch({max_tokens:900,messages:[{role:"user",content:prompt}]},"marketSize");
      var text=aiText(data);
      fdRef.current.marketSize=text;
      saveToStorage();
      setMsVersion(function(v){return v+1;});
    }catch(e){}
    setMsLoading(false);
  }

  async function suggestTargetCust(mode,note){
    setTcLoading(true);
    (function(){var was=fdRef.current.targetCust||"";stashAI("tc",function(){fdRef.current.targetCust=was;saveToStorage();setTcVersion(function(v){return v+1;});});})();
    setTcVersion(function(v){return v+1;});
    var prompt="Describe the target customer or market for this business, in 2-4 sentences of plain prose.\n\n"+
      "Business: "+(fdRef.current.bizName||"this business")+"\n"+
      "Industry: "+(fdRef.current.industry||"not specified")+"\n"+
      "Location(s): "+(fdRef.current.locations||"New Zealand")+"\n"+
      "What the business does: "+(fdRef.current.description||fdRef.current.history||"not specified")+"\n"+
      "The problem it solves / gap in the market: "+(fdRef.current.problem||"not specified")+"\n"+
      "Sells: "+(fdRef.current.sells||"not specified")+"\n"+
      "Position statement: "+(fdRef.current.position||"not specified")+"\n"+
      "Stage: "+(fdRef.current.stage||"not specified")+"\n"+
      "Current customers: "+(fdRef.current.currentCust||"none stated")+"\n\n"+
      "Rules:\n"+
      "- Be specific about who they are: the type of person or organisation, roughly what size or life stage, where they are, and what situation puts them in the market.\n"+
      "- Say what they need or what problem they are trying to solve, and why this business suits them.\n"+
      "- Where the position statement names a customer, build on that rather than contradicting it.\n"+
      "- Narrow it to a market this business can realistically reach at its stage. Do not describe everyone who could conceivably buy.\n"+
      "- Realistic for a small business in "+bizLocation()+". Plain prose, no bullet points, no headings, no preamble. Under 120 words.";
    prompt+=revisionNote(mode,fdRef.current.targetCust,note);
    try{
      prompt+=AI_WRITE_RULES;
      var data=await aiFetch({max_tokens:600,messages:[{role:"user",content:prompt}]},"targetCust");
      var text=aiText(data);
      fdRef.current.targetCust=text;
      saveToStorage();
      setTcVersion(function(v){return v+1;});
    }catch(e){}
    setTcLoading(false);
  }

  // Sits below the competitor fields on the form, so it can use them. An
  // advantage stated without reference to who you are competing against tends
  // to come back as generic marketing copy.
  // Vision and Values. Both read the position statement, which is why they sit
  // downstream of it: a vision that contradicts the positioning is worse than
  // no vision at all.
  async function suggestVision(mode,note){
    setVisLoading(true);
    (function(){var was=fdRef.current.vision||"";stashAI("vis",function(){fdRef.current.vision=was;saveToStorage();setVisVersion(function(v){return v+1;});});})();
    setVisVersion(function(v){return v+1;});
    var yr=new Date().getFullYear()+2;
    var prompt="Write a one-sentence vision statement for this business.\n\n"+
      "Business: "+(fdRef.current.bizName||"this business")+"\n"+
      "Industry: "+(fdRef.current.industry||"not specified")+"\n"+
      "Location(s): "+(fdRef.current.locations||"New Zealand")+"\n"+
      "What the business does: "+(fdRef.current.description||fdRef.current.history||"not specified")+"\n"+
      "The problem it solves / gap in the market: "+(fdRef.current.problem||"not specified")+"\n"+
      "Sells: "+(fdRef.current.sells||"not specified")+"\n"+
      "Position statement: "+(fdRef.current.position||"not specified")+"\n"+
      "Target customer: "+(fdRef.current.targetCust||"not specified")+"\n"+
      "Stage: "+(fdRef.current.stage||"not specified")+"\n"+
      "Goals: "+(goals.filter(Boolean).join("; ")||"not specified")+"\n\n"+
      "Rules:\n"+
      "- Follow the shape: By (year) be the (ambition) for (who). Name a year, an ambition, and who it is for.\n"+
      "- Use "+yr+" as the year unless the goals above imply a different horizon.\n"+
      "- Match the ambition to the size of the business. A single-operator business becoming the best known in its town is a real vision; becoming a national market leader is not.\n"+
      "- Build on the position statement rather than contradicting it, and name the same customer it names.\n"+
      "- One sentence. No preamble, no quotation marks, no heading. Under 40 words.";
    prompt+=revisionNote(mode,fdRef.current.vision,note);
    try{
      prompt+=AI_WRITE_RULES;
      var data=await aiFetch({max_tokens:500,messages:[{role:"user",content:prompt}]});
      var text=aiText(data);
      fdRef.current.vision=text;
      saveToStorage();
      setVisVersion(function(v){return v+1;});
    }catch(e){}
    setVisLoading(false);
  }

  async function suggestValues(mode,note){
    setValLoading(true);
    (function(){var was=fdRef.current.values||"";stashAI("val",function(){fdRef.current.values=was;saveToStorage();setValVersion(function(v){return v+1;});});})();
    setValVersion(function(v){return v+1;});
    var prompt="Write three core values for this business.\n\n"+
      "Business: "+(fdRef.current.bizName||"this business")+"\n"+
      "Industry: "+(fdRef.current.industry||"not specified")+"\n"+
      "What the business does: "+(fdRef.current.description||fdRef.current.history||"not specified")+"\n"+
      "The problem it solves / gap in the market: "+(fdRef.current.problem||"not specified")+"\n"+
      "Sells: "+(fdRef.current.sells||"not specified")+"\n"+
      "Why the owner started it: "+(fdRef.current.history||"not specified")+"\n"+
      "Position statement: "+(fdRef.current.position||"not specified")+"\n"+
      "Target customer: "+(fdRef.current.targetCust||"not specified")+"\n"+
      "Competitive advantage: "+(fdRef.current.advantage||"not specified")+"\n\n"+
      "Rules:\n"+
      "- Exactly three values. One per line, formatted as: Name - a short plain-English explanation of what it means in practice here.\n"+
      "- Draw them from what this business actually does and why the owner started it. A value that would fit any business in any industry is not worth writing down.\n"+
      "- Say what the value means for this business specifically, not what the word means in general.\n"+
      "- Avoid the empty ones: integrity, excellence, innovation, passion, teamwork - unless there is something concrete above that gives one of them real meaning here.\n"+
      "- No preamble, no heading, no bullet characters, no numbering. Under 70 words in total.";
    prompt+=revisionNote(mode,fdRef.current.values,note);
    try{
      prompt+=AI_WRITE_RULES;
      var data=await aiFetch({max_tokens:500,messages:[{role:"user",content:prompt}]});
      var text=aiText(data);
      fdRef.current.values=text;
      saveToStorage();
      setValVersion(function(v){return v+1;});
    }catch(e){}
    setValLoading(false);
  }

  async function suggestAdvantage(mode,note){
    setAdvLoading(true);
    (function(){var was=fdRef.current.advantage||"";stashAI("adv",function(){fdRef.current.advantage=was;saveToStorage();setAdvVersion(function(v){return v+1;});});})();
    setAdvVersion(function(v){return v+1;});
    var prompt="State the competitive advantage or unique selling point of this business compared to its competitors, in 2-4 sentences of plain prose.\n\n"+
      "Business: "+(fdRef.current.bizName||"this business")+"\n"+
      "Industry: "+(fdRef.current.industry||"not specified")+"\n"+
      "Location(s): "+(fdRef.current.locations||"New Zealand")+"\n"+
      "What the business does: "+(fdRef.current.description||fdRef.current.history||"not specified")+"\n"+
      "The problem it solves / gap in the market: "+(fdRef.current.problem||"not specified")+"\n"+
      "Sells: "+(fdRef.current.sells||"not specified")+"\n"+
      "Position statement: "+(fdRef.current.position||"not specified")+"\n"+
      "Target customer: "+(fdRef.current.targetCust||"not specified")+"\n"+
      "Competitors: "+(fdRef.current.competitors||"not specified")+"\n"+
      "Competitor strengths and weaknesses: "+(fdRef.current.compStrWeakness||"not specified")+"\n"+
      "Intellectual property: "+(fdRef.current.ip||"none stated")+"\n"+
      "Team: "+(fdRef.current.team||"not specified")+"\n\n"+
      "Rules:\n"+
      "- Say what this business offers that the named competitors do not, and why that matters to the target customer above.\n"+
      "- Be concrete. Avoid empty claims like \"great service\", \"passionate team\" or \"customer focused\" unless there is something specific behind them.\n"+
      "- Where there is real intellectual property, a genuine cost or access advantage, or specific expertise, lead with it.\n"+
      "- Do not claim an advantage the information above does not support. If the honest answer is that the business competes on a narrower focus or on serving a segment the larger players ignore, say that instead.\n"+
      "- Realistic for a small business in "+bizLocation()+". Plain prose, no bullet points, no headings, no preamble. Under 120 words.";
    prompt+=revisionNote(mode,fdRef.current.advantage,note);
    try{
      prompt+=AI_WRITE_RULES;
      var data=await aiFetch({max_tokens:600,messages:[{role:"user",content:prompt}]});
      var text=aiText(data);
      fdRef.current.advantage=text;
      saveToStorage();
      setAdvVersion(function(v){return v+1;});
    }catch(e){}
    setAdvLoading(false);
  }

  async function suggestCompetitors(mode,note){
    setCompLoading(true);
    (function(){var was=fdRef.current.competitors||"";stashAI("comp",function(){fdRef.current.competitors=was;saveToStorage();setCompVersion(function(v){return v+1;});});})();
    setCompVersion(function(v){return v+1;});
    // The field asks two things - who the competitors are AND how this business
    // differs - so the prompt has to answer both, and needs the positioning and
    // target customer to do it. This text also feeds section 2 of the plan,
    // where competitor strengths and weaknesses are required.
    var prompt="Identify the 3-4 main competitors for this business, and for each one say what they are genuinely good at and how this business differs.\n\n"+
      "Business: "+(fdRef.current.bizName||"this business")+"\n"+
      "Industry: "+(fdRef.current.industry||"not specified")+"\n"+
      "Location(s): "+(fdRef.current.locations||"New Zealand")+"\n"+
      "What the business does: "+(fdRef.current.description||fdRef.current.history||"not specified")+"\n"+
      "The problem it solves / gap in the market: "+(fdRef.current.problem||"not specified")+"\n"+
      "Sells: "+(fdRef.current.sells||"not specified")+"\n"+
      "Position statement: "+(fdRef.current.position||"not specified")+"\n"+
      "Target customer: "+(fdRef.current.targetCust||"not specified")+"\n\n"+
      "Write one short paragraph per competitor, in this shape:\n"+
      "[Competitor name] - [what they do and what they are genuinely strong at]. [Where this business differs or can compete].\n\n"+
      "Rules:\n"+
      "- Name real, plausible competitors for the stated industry and location. Include indirect alternatives (for example doing it manually, or a general-purpose tool) where those are the realistic competition.\n"+
      "- Give each competitor genuine credit. Do not dismiss them or list only weaknesses.\n"+
      "- Base the difference on the position statement and target customer above. If those are not specified, describe the likely basis for differentiation rather than inventing specifics.\n"+
      "- Plain prose, no bullet points, no headings, no preamble. Keep the whole answer under 180 words.";
    prompt+=revisionNote(mode,fdRef.current.competitors,note);
    try{
      prompt+=AI_WRITE_RULES;
      var data=await aiFetch({max_tokens:700,messages:[{role:"user",content:prompt}]});
      var text=aiText(data);
      fdRef.current.competitors=text;
      saveToStorage();
      setCompVersion(function(v){return v+1;});
    }catch(e){}
    setCompLoading(false);
  }

  async function suggestCompSW(mode,note){
    setCswLoading(true);
    (function(){var was=fdRef.current.compStrWeakness||"";stashAI("csw",function(){fdRef.current.compStrWeakness=was;saveToStorage();setCompSwVersion(function(v){return v+1;});});})();
    setCompSwVersion(function(v){return v+1;});
    var comps=fdRef.current.competitors||"";
    if(!comps.trim()){setCompSwVersion(function(v){return v+1;});return;}
    var prompt="Based ONLY on the following competitors already identified, summarise their key strengths and weaknesses. Do not introduce any other competitors.\n\nCompetitors:\n"+comps+"\n\nFormat each as '[Competitor name]: Strengths - ... Weaknesses - ...' Keep it concise.";
    prompt+=revisionNote(mode,fdRef.current.compStrWeakness,note);
    try{
      prompt+=AI_WRITE_RULES;
      var data=await aiFetch({max_tokens:700,messages:[{role:"user",content:prompt}]});
      var text=aiText(data);
      fdRef.current.compStrWeakness=text;
      saveToStorage();
      setCompSwVersion(function(v){return v+1;});
    }catch(e){}
    setCswLoading(false);
  }

  async function suggestGoalCard(i,mode,note){
    setGoalCardLoading(function(prev){var n=Object.assign({},prev);n[i]=true;return n;});
    (function(){var wasH=fdRef.current["goalHow"+(i+1)]||"",wasR=fdRef.current["goalRes"+(i+1)]||"";stashAI("gc"+i,function(){fdRef.current["goalHow"+(i+1)]=wasH;fdRef.current["goalRes"+(i+1)]=wasR;saveToStorage();setGoalCardVer(function(prev){var n=Object.assign({},prev);n[i]=(n[i]||0)+1;return n;});});})();
    var prompt="For this specific business goal, suggest:\n1. How to achieve it (2-3 concrete action steps, 1-2 sentences)\n2. Resources needed (people, tools, budget - 1-2 sentences)\n\nBusiness: "+(fdRef.current.bizName||"")+" - "+(fdRef.current.description||fdRef.current.history||"")+"\nProblem solved / gap in the market: "+(fdRef.current.problem||"not specified")+"\nIndustry: "+(fdRef.current.industry||"")+"\nPosition statement: "+(fdRef.current.position||"not specified")+"\nGoal: "+(goals[i]||"")+"\n\nReturn in this exact format:\nHow: [your suggestion]\nResources: [your suggestion]";
    prompt+=revisionNote(mode,["How: "+(fdRef.current["goalHow"+(i+1)]||""),"Resources: "+(fdRef.current["goalRes"+(i+1)]||"")].join("\n"),note);
    try{
      prompt+=AI_WRITE_RULES;
      var data=await aiFetch({max_tokens:600,messages:[{role:"user",content:prompt}]});
      var text=aiText(data);
      var howMatch=text.match(/How:\s*([\s\S]+?)(?:\nResources:|$)/);
      var resMatch=text.match(/Resources:\s*([\s\S]+?)$/);
      if(howMatch)fdRef.current["goalHow"+(i+1)]=howMatch[1].trim();
      if(resMatch)fdRef.current["goalRes"+(i+1)]=resMatch[1].trim();
      saveToStorage();
      setGoalCardVer(function(prev){var n=Object.assign({},prev);n[i]=(n[i]||0)+1;return n;});
    }catch(e){}
    setGoalCardLoading(function(prev){var n=Object.assign({},prev);n[i]=false;return n;});
  }

  // Accent used in the Word document. Blank means the B-PlanDIY navy.
  function brandHex(){
    var c=String(brandColour||"").replace("#","").trim();
    return /^[0-9a-fA-F]{6}$/.test(c)?c.toLowerCase():"01236d";
  }

  // Downscaled in a canvas before it is stored, never at render time. Keeps the
  // data URI to roughly 40-60KB whatever was chosen.
  function handleLogoFile(file){
    setLogoErr("");
    if(!file)return;
    if(!/^image\//.test(file.type)){setLogoErr("That is not an image file. Please choose a PNG or JPG.");return;}
    if(file.size>8*1024*1024){setLogoErr("That image is very large. Please choose one under 8MB.");return;}
    var reader=new FileReader();
    reader.onload=function(){
      var img=new Image();
      img.onload=function(){
        try{
          var MAX=500;
          var w=img.width,h=img.height;
          if(w>MAX||h>MAX){ var k=Math.min(MAX/w,MAX/h); w=Math.round(w*k); h=Math.round(h*k); }
          var cv=document.createElement("canvas");
          cv.width=w;cv.height=h;
          var ctx=cv.getContext("2d");
          // White behind the image: a transparent PNG would otherwise come out
          // black once flattened into the Word document.
          ctx.fillStyle="#ffffff";ctx.fillRect(0,0,w,h);
          ctx.drawImage(img,0,0,w,h);
          var out=cv.toDataURL("image/png");
          if(out.length>900000){ out=cv.toDataURL("image/jpeg",0.85); }
          fdRef.current.brandLogo=out;
          fdRef.current.brandLogoW=String(w);
          fdRef.current.brandLogoH=String(h);
          try{ saveToStorage(); }catch(e){}
          // saveToStorage swallows quota errors, so confirm it actually landed.
          var ok=false;
          try{ ok=(JSON.parse(localStorage.getItem(STORAGE_KEY)||"{}").brandLogo||"")===out; }catch(e){}
          if(!ok){
            fdRef.current.brandLogo="";
            saveToStorage();
            setLogoErr("There was not enough room to save that logo. Try a smaller or simpler image.");
            return;
          }
          setBrandLogo(out);
        }catch(e){ setLogoErr("That image could not be read. Please try a different file."); }
      };
      img.onerror=function(){ setLogoErr("That image could not be read. Please try a different file."); };
      img.src=reader.result;
    };
    reader.onerror=function(){ setLogoErr("That file could not be read. Please try again."); };
    reader.readAsDataURL(file);
  }
  function clearLogo(){
    fdRef.current.brandLogo="";fdRef.current.brandLogoW="";fdRef.current.brandLogoH="";
    saveToStorage();setBrandLogo("");setLogoErr("");
  }

  function downloadCashflowExcel(){
    // The forecast stays on screen for everyone; taking it away as a file is
    // part of what unlocking buys, alongside the written plan and the Word
    // document. Checked before anything is built, so a locked user gets the
    // message rather than a download that silently does nothing.
    if(!hasAi()){
      aiLockedNotice();
      track("ai_locked",{ai_state:aiAccess(),ai_kind:"excel_export"});
      return;
    }
    var cfRows=liveRows;
    if(!cfRows||!cfRows.length){alert("No cashflow data to export.");return;}
    var bizName=fdRef.current.bizName||"Business";
    var mos=cfRows.map(function(r){return r.month.replace("Month ","M");});

  // ---------------------------------------------------------------------------
  // Minimal .xlsx writer. An .xlsx is a zip of XML parts; JSZip is already
  // loaded for the Word export, so this replaces SheetJS (881KB, two high
  // advisories) with the few parts we actually use: one sheet of strings and
  // numbers, column widths, a frozen pane, and a 2dp format on named rows.
  // ---------------------------------------------------------------------------
  function bpdBuildXlsx(opts){
    var data      = opts.data;                       // array of arrays
    var sheetName = opts.sheetName || "Sheet1";
    var cols      = opts.cols      || [];            // [{wch:28},…]
    var freeze    = opts.freeze    || null;          // {xSplit:1,ySplit:3}
    var decRows   = opts.decimalRowLabels || [];     // first-column labels shown to 2dp
    var JSZipRef  = opts.JSZip;

    function esc(v){
      return String(v)
        .replace(/[\x00-\x08\x0B\x0C\x0E-\x1F]/g,"")
        .replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")
        .replace(/"/g,"&quot;");
    }
    function colRef(n){                               // 0 -> A, 26 -> AA
      var s="";
      for(n=n+1; n>0; ){ var r=(n-1)%26; s=String.fromCharCode(65+r)+s; n=(n-r-1)/26; }
      return s;
    }

    var decSet={};
    decRows.forEach(function(l){ decSet[l]=1; });

    var rowsXml=[], maxC=0;
    for(var R=0;R<data.length;R++){
      var row=data[R]||[], cells=[];
      var twoDp = decSet[row[0]] ? true : false;
      for(var C=0;C<row.length;C++){
        var v=row[C];
        if(v===null||v===undefined||v==="") continue;
        if(C>maxC) maxC=C;
        var ref=colRef(C)+(R+1);
        if(typeof v==="number"&&isFinite(v)){
          cells.push('<c r="'+ref+'"'+(twoDp&&C>0?' s="1"':'')+'><v>'+v+'</v></c>');
        }else{
          cells.push('<c r="'+ref+'" t="inlineStr"><is><t xml:space="preserve">'+esc(v)+'</t></is></c>');
        }
      }
      if(cells.length) rowsXml.push('<row r="'+(R+1)+'">'+cells.join("")+'</row>');
    }

    var colsXml="";
    if(cols.length){
      colsXml="<cols>"+cols.map(function(c,i){
        var w=(c.wch||10)+0.83203125;   // SheetJS's wch -> width padding
        return '<col min="'+(i+1)+'" max="'+(i+1)+'" width="'+w+'" customWidth="1"/>';
      }).join("")+"</cols>";
    }

    var paneXml="";
    if(freeze){
      var x=freeze.xSplit||0, y=freeze.ySplit||0;
      paneXml='<pane xSplit="'+x+'" ySplit="'+y+'" topLeftCell="'+colRef(x)+(y+1)+
              '" activePane="bottomRight" state="frozen"/>'+
              '<selection pane="bottomRight" activeCell="'+colRef(x)+(y+1)+'" sqref="'+colRef(x)+(y+1)+'"/>';
    }
    var dim="A1:"+colRef(maxC)+(data.length||1);

    var sheet='<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'+
      '<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">'+
      '<dimension ref="'+dim+'"/>'+
      '<sheetViews><sheetView workbookViewId="0">'+paneXml+'</sheetView></sheetViews>'+
      '<sheetFormatPr defaultRowHeight="15"/>'+
      colsXml+'<sheetData>'+rowsXml.join("")+'</sheetData>'+
      '</worksheet>';

    var styles='<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'+
      '<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">'+
      '<numFmts count="1"><numFmt numFmtId="164" formatCode="0.00"/></numFmts>'+
      '<fonts count="1"><font><sz val="11"/><name val="Calibri"/><family val="2"/></font></fonts>'+
      '<fills count="2"><fill><patternFill patternType="none"/></fill>'+
      '<fill><patternFill patternType="gray125"/></fill></fills>'+
      '<borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders>'+
      '<cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>'+
      '<cellXfs count="2">'+
        '<xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/>'+
        '<xf numFmtId="164" fontId="0" fillId="0" borderId="0" xfId="0" applyNumberFormat="1"/>'+
      '</cellXfs>'+
      '<cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles>'+
      '</styleSheet>';

    var workbook='<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'+
      '<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"'+
      ' xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">'+
      '<sheets><sheet name="'+esc(sheetName).slice(0,31)+'" sheetId="1" r:id="rId1"/></sheets>'+
      '</workbook>';

    var wbRels='<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'+
      '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">'+
      '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/>'+
      '<Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>'+
      '</Relationships>';

    var rootRels='<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'+
      '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">'+
      '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/>'+
      '</Relationships>';

    var contentTypes='<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'+
      '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">'+
      '<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>'+
      '<Default Extension="xml" ContentType="application/xml"/>'+
      '<Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>'+
      '<Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>'+
      '<Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>'+
      '</Types>';

    var zip=new JSZipRef();
    zip.file("[Content_Types].xml",contentTypes);
    zip.folder("_rels").file(".rels",rootRels);
    var xl=zip.folder("xl");
    xl.file("workbook.xml",workbook);
    xl.file("styles.xml",styles);
    xl.folder("_rels").file("workbook.xml.rels",wbRels);
    xl.folder("worksheets").file("sheet1.xml",sheet);
    return zip;
  }

    function buildExcel(){
      if(!window.JSZip){alert("Excel library not loaded. Please try again.");return;}
      var taxWord=(cfRows[0]&&cfRows[0].taxWord)||"tax";
      var data=[];
      var header=[""].concat(mos).concat(["Total"]);
      function dr(label,vals,opts){
        opts=opts||{};
        var tot=vals.reduce(function(a,b){return a+(b||0);},0);
        // Averages must not be summed - leave their Total cell blank
        return [label].concat(vals.map(function(v){return v||0;})).concat([opts.noTotal?"":tot]);
      }
      function sr(label){return [label].concat(Array(mos.length+1).fill(""));}

      data.push([bizName+" - 12 Month Cashflow Forecast"]);
      data.push([]);
      data.push(header);
      data.push(sr("KEY DRIVERS"));
      data.push(dr("Units Sold",cfRows.map(function(r){return r.units||0;})));
      data.push(dr("Avg Price",cfRows.map(function(r){return r.avgPrice||0;}),{noTotal:true}));
      data.push(dr("Avg Cost",cfRows.map(function(r){return r.avgCost||0;}),{noTotal:true}));
      data.push(sr("REVENUE"));
      data.push(dr("Products/Services",cfRows.map(function(r){return r.revProducts||0;})));
      data.push(dr("Other Revenue",cfRows.map(function(r){return r.revOther||0;})));
      data.push(dr("Total Revenue",cfRows.map(function(r){return r.revenue||0;})));
      data.push(sr("COST OF SALES"));
      data.push(dr("Cost of Sales",cfRows.map(function(r){return r.cogs||0;})));
      data.push(dr("Gross Profit",cfRows.map(function(r){return r.grossProfit||0;})));
      (function(){
        var gpT=cfRows.reduce(function(s,r){return s+(r.grossProfit||0);},0);
        var revT=cfRows.reduce(function(s,r){return s+(r.revenue||0);},0);
        data.push(["Gross Profit %"].concat(cfRows.map(function(r){return gpPct(r.grossProfit,r.revenue);})).concat([gpPct(gpT,revT)]));
      })();
      data.push(sr("EXPENSES"));
      expCats.forEach(function(c){
        var ev=cfRows.map(function(r){return r.expDetail&&r.expDetail[c.id]||0;});
        if(ev.some(function(v){return v!==0;}))data.push(dr(c.l,ev));
      });
      data.push(dr("Total Expenses",cfRows.map(function(r){return r.totalExpenses||0;})));
      if(cfRows.some(function(r){return (r.gainOnSale||0)!==0;}))
        data.push(dr(saleLineLabel(cfRows),cfRows.map(function(r){return r.gainOnSale||0;})));
      data.push(dr("Net Profit/(Loss)",cfRows.map(function(r){return r.netProfit||0;})));
      if(cfRows.some(function(r){return (r.incomeTax||0)!==0;})){
        data.push(dr("Income tax (estimated)",cfRows.map(function(r){return -(r.incomeTax||0);})));
        data.push(dr("Profit after tax",cfRows.map(function(r){return r.profitAfterTax||0;})));
      }
      (function(){
        var recon=[
          {k:"depreciation",   l:"Add back depreciation (not paid to anyone)"},
          {k:"rcGainSale",     l:"Take out the gain or loss on sale (the money is in Asset transactions)"},
          {k:"interestNonCash",l:"Add back interest (already in your loan repayment)"},
          {k:"rcDebtors",      l:"Timing: sales not yet collected"},
          {k:"rcStockCred",    l:"Timing: stock bought and suppliers paid"},
          {k:"rcExpTiming",    l:"Timing: running costs not yet paid"}
        ].filter(function(x){return cfRows.some(function(r){return (r[x.k]||0)!==0;});});
        if(!recon.length)return;
        data.push(sr(cfRows.some(function(r){return (r.incomeTax||0)!==0;})
          ?"PROFIT TO CASH (STARTING FROM NET PROFIT, BEFORE INCOME TAX)"
          :"PROFIT TO CASH"));
        recon.forEach(function(x){
          data.push(dr(x.l,cfRows.map(function(r){return r[x.k]||0;})));
        });
        data.push(dr("Cash from trading",cfRows.map(function(r){return r.cashFromTrading||0;})));
      })();
      data.push(sr("OTHER TRANSACTIONS"));
      txCats.forEach(function(c){
        var tv=cfRows.map(function(r){return r.txDetail&&r.txDetail[c.id]||0;});
        if(tv.some(function(v){return v!==0;}))data.push(dr(txLabel(c,cfRows[0]&&cfRows[0].taxWord),tv));
      });
      data.push(dr("Total Other Transactions",cfRows.map(function(r){return r.otherTx||0;})));
      data.push(sr("CASHFLOW"));
      data.push(dr("Opening Balance",cfRows.map(function(r){return r.openingBalance||0;}),{noTotal:true}));
      data.push(dr("Net Cashflow",cfRows.map(function(r){return r.netCashflow||0;})));
      data.push(dr("Closing Balance",cfRows.map(function(r){return r.closingBalance||0;}),{noTotal:true}));
      (function(){
        var bal=[
          {k:"debtorsBal",  l:"Owed to you (excluding "+taxWord+")"},
          {k:"creditorsBal",l:"Owed by you (excluding "+taxWord+")"},
          {k:"stockBal",    l:"Stock on hand"},
          {k:"loanBalance", l:"Loan still to repay"},
          {k:"assetNbv",    l:"Equipment and vehicles, written down value",
                             vals:assetNbvSeries(cfRows)},
          {k:"taxBal",      l:taxWord+" owing (or refund due)"},
          {k:"taxReserve",  l:"Income tax set aside, running total"},
          {k:"lossCarried", l:"Tax loss carried forward"}
        ].filter(function(x){
          var v=x.vals||cfRows.map(function(r){return r[x.k]||0;});
          return v.some(function(n){return n!==0;});
        });
        if(!bal.length)return;
        data.push([]);
        data.push(sr("POSITION AT THE END OF EACH MONTH"));
        bal.forEach(function(x){
          data.push(dr(x.l,x.vals||cfRows.map(function(r){return r[x.k]||0;}),{noTotal:true}));
        });
      })();
      (function(){
        // The same caveats the screen carries, so the file still says them
        // once it has been emailed on to somebody.
        var last=cfRows[cfRows.length-1]||{};
        var owing=Math.round(last.taxBal||0);
        data.push([]);
        data.push(sr("NOTES"));
        var itTot=cfRows.reduce(function(s,r){return s+(r.incomeTax||0);},0);
        var itRate=parseFloat(fdRef.current.incTaxRate||0)||0;
        var itAside=String(fdRef.current.incTaxAside||"")==="1";
        if(!itTot){
          data.push(["Net profit is before income tax. No income tax has been calculated on profit, so the closing balance makes no allowance for paying it."]);
        } else if(itAside){
          data.push(["Income tax of about "+Math.round(itTot).toLocaleString()+" is estimated at "+itRate+"% of profit and set aside each month, so the closing balance already allows for paying it."]);
        } else {
          data.push(["Income tax of about "+Math.round(itTot).toLocaleString()+" is estimated at "+itRate+"% of profit, but it is not taken out of the bank in this forecast, so the closing balance makes no allowance for paying it."]);
        }
        if(last.lossCarried)data.push(["A tax loss of about "+Math.round(last.lossCarried).toLocaleString()+" is still carried forward at the end of month 12, which reduces the tax on later profits."]);
        if(owing>0)data.push(["The closing balance still holds about "+Math.round(owing).toLocaleString()+" of "+taxWord+" owing and not yet paid."]);
        if(owing<0)data.push(["About "+Math.abs(Math.round(owing)).toLocaleString()+" of "+taxWord+" is owed back to you at the end of the year."]);
        if(last.debtorsBal)data.push(["Customers still owe "+Math.round(last.debtorsBal).toLocaleString()+" excluding "+taxWord+" at the end of month 12, which is not in the closing balance."]);
        if(last.creditorsBal)data.push(["Suppliers are still owed "+Math.round(last.creditorsBal).toLocaleString()+" excluding "+taxWord+" at the end of month 12, which has to come out of it."]);
        data.push(["Prepared with B-PlanDIY. Figures are a forecast, not advice - check them with your accountant."]);
      })();

      var wsCols=[{wch:28}];
      for(var wi=0;wi<mos.length+1;wi++)wsCols.push({wch:12});
      var zip=bpdBuildXlsx({
        data:data,
        sheetName:"Cashflow Forecast",
        cols:wsCols,
        freeze:{xSplit:1,ySplit:3},
        decimalRowLabels:["Avg Price","Avg Cost"],
        JSZip:window.JSZip
      });
      zip.generateAsync({type:"blob",compression:"DEFLATE",
        mimeType:"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"})
        .then(function(blob){
          var url=URL.createObjectURL(blob);
          track("export_excel",{});
          var a=document.createElement("a");
          a.href=url;a.download=bizName.replace(/[^a-z0-9]/gi,"-")+"-cashflow.xlsx";
          document.body.appendChild(a);a.click();
          setTimeout(function(){document.body.removeChild(a);URL.revokeObjectURL(url);},1000);
        })
        .catch(function(err){alert("Could not build the Excel file: "+err.message);});
    }

    if(window.JSZip){
      buildExcel();
    } else {
      var zipScript=document.createElement("script");
      zipScript.src="https://cdn.jsdelivr.net/npm/jszip@3.10.1/dist/jszip.min.js";
      zipScript.integrity="sha384-+mbV2IY1Zk/X1p/nWllGySJSUN8uMs+gUAN10Or95UBH0fpj6GfKgPmgC5EXieXG";
      zipScript.crossOrigin="anonymous";
      zipScript.onload=function(){buildExcel();};
      zipScript.onerror=function(){alert("Could not load Excel library. Please try again.");};
      document.head.appendChild(zipScript);
    }
  }
  function generateWordDoc(){
    if(planFailed||!planHtml){
      alert("The business plan has not been generated yet. Please press Generate Business Plan first.");
      return;
    }
    function fmtN(n){var v=Math.round(Number(n));return(v<0?"-"+CUR:CUR)+Math.abs(v).toLocaleString();}
    var f=fdRef.current;
    var cfRows=liveRows;
    var today=new Date();
    var months2=["January","February","March","April","May","June","July","August","September","October","November","December"];
    var dateStr=today.getDate()+" "+months2[today.getMonth()]+" "+today.getFullYear();

    function buildAndSave(){
      var docx=window.docx||window.DocxJS||window.DOCX;
      if(!docx||!docx.Document){
        // Try to find it — UMD builds sometimes use different global names
        var keys=Object.keys(window).filter(function(k){return window[k]&&window[k].Document&&window[k].Packer;});
        if(keys.length){docx=window[keys[0]];}
      }
      if(!docx||!docx.Document){alert("docx library not loaded — please try again in a moment");return;}
      var Document=docx.Document,Packer=docx.Packer,Paragraph=docx.Paragraph,TextRun=docx.TextRun;
      var HeadingLevel=docx.HeadingLevel,Table=docx.Table,TableRow=docx.TableRow,TableCell=docx.TableCell;
      var WidthType=docx.WidthType,AlignmentType=docx.AlignmentType,ShadingType=docx.ShadingType;
      var TableLayoutType=docx.TableLayoutType||{FIXED:"fixed"};
      var ImageRun=docx.ImageRun;
      var FONT="Aptos";
      // Portrait: 12240 x 15840 twips (A4), Landscape: 15840 x 12240
      // A4 = 11906 x 16838 twips.
      // NOTE: docx flips width/height itself when orientation is LANDSCAPE
      // (w:w = height, w:h = width). So BOTH entries below pass A4 portrait
      // dimensions; the orientation flag alone decides the result.
      // Passing 16838x11906 with "landscape" yields a PORTRAIT page.
      var PORTRAIT={width:11906,height:16838,orientation:"portrait"};
      var LANDSCAPE={width:11906,height:16838,orientation:"landscape"};
      var MARGIN={top:720,right:720,bottom:720,left:720};

      // --- Section 1: Business Plan (Portrait) ---
      var planChildren=[];
      var ACCENT=brandHex();
      // "Use my own Word styles" leaves headings as bare Heading 1 / Heading 2.
      // Direct formatting beats styles in Word, so hard-coding a colour and size
      // means applying a company template or Style Set from the Design tab does
      // nothing. Omitting them lets the user's own template take over.
      var OWN=useOwnStyles;
      if(f.brandLogo){
        try{
          var lw=parseInt(f.brandLogoW)||0, lh=parseInt(f.brandLogoH)||0;
          // Scaled to at most 180pt wide and 90pt tall, keeping the aspect ratio.
          var dw=180, dh=lh&&lw?Math.round(180*lh/lw):90;
          if(dh>90){ dh=90; dw=lw&&lh?Math.round(90*lw/lh):180; }
          var b64=String(f.brandLogo).split(",")[1]||"";
          var mt=/^data:image\/([a-z]+)/.exec(String(f.brandLogo));
          planChildren.push(new Paragraph({alignment:AlignmentType.CENTER,spacing:{after:180},children:[
            new ImageRun({data:Uint8Array.from(atob(b64),function(ch){return ch.charCodeAt(0);}),
              transformation:{width:dw,height:dh},type:(mt&&mt[1]==="jpeg")?"jpg":"png"})
          ]}));
        }catch(logoErr2){
          planChildren.push(new Paragraph({alignment:AlignmentType.CENTER,spacing:{after:80},
            children:[new TextRun({text:"(Your logo could not be added to this document \u2014 the plan itself is unaffected.)",italics:true,size:18,color:"7A5E18"})]}));
        }
      }
      planChildren.push(new Paragraph({alignment:AlignmentType.CENTER,spacing:{after:160},children:[new TextRun(Object.assign({text:f.bizName||"Business Plan",font:FONT},OWN?{bold:true,size:48}:{bold:true,size:48,color:ACCENT}))]}));
      planChildren.push(new Paragraph({alignment:AlignmentType.CENTER,spacing:{after:80},children:[new TextRun(Object.assign({text:"Business Plan and Cashflow Forecast",size:32,font:FONT},OWN?{}:{color:"d0b16f"}))]}));
      planChildren.push(new Paragraph({alignment:AlignmentType.CENTER,spacing:{after:320},children:[new TextRun({text:dateStr,size:20,color:"6b7280",font:FONT})]}));
      if(planHtml){
        var strippedHtml=planHtml.replace(/<div[^>]*text-align:center[\s\S]*?<\/div>\s*<\/div>/i,"").replace(/<div[^>]*text-align:center[^>]*>[\s\S]*?<\/div>/i,"").trim();
        // Tags are stripped above, but HTML entities must also be decoded or
        // they appear literally in Word (e.g. "&amp;" instead of "&").
        // &amp; is decoded last so "&amp;lt;" correctly yields "&lt;".
        function decodeEntities(s){
          return String(s)
            .replace(/&nbsp;/g," ")
            .replace(/&lt;/g,"<")
            .replace(/&gt;/g,">")
            .replace(/&quot;/g,'"')
            .replace(/&#0?39;/g,"'")
            .replace(/&apos;/g,"'")
            .replace(/&amp;/g,"&");
        }
        var clean=decodeEntities(strippedHtml.replace(/<h2[^>]*>(.*?)<\/h2>/gi,"\n##$1\n").replace(/<h3[^>]*>(.*?)<\/h3>/gi,"\n###$1\n").replace(/<p[^>]*>(.*?)<\/p>/gi,"$1\n").replace(/<li[^>]*>(.*?)<\/li>/gi,"- $1\n").replace(/<[^>]+>/g,"").replace(/\*\*/g,""));
        clean.split("\n").forEach(function(ln){
          var t=ln.trim();if(!t)return;
          if(t.startsWith("##")&&!t.startsWith("###"))planChildren.push(new Paragraph({heading:HeadingLevel.HEADING_1,spacing:{before:280,after:80},children:[new TextRun(OWN?{text:t.replace(/^##\s*/,"")}:{text:t.replace(/^##\s*/,""),bold:true,color:ACCENT,size:28,font:FONT})]}));
          else if(t.startsWith("###"))planChildren.push(new Paragraph({heading:HeadingLevel.HEADING_2,spacing:{before:160,after:60},children:[new TextRun(OWN?{text:t.replace(/^###\s*/,"")}:{text:t.replace(/^###\s*/,""),bold:true,color:"374151",size:24,font:FONT})]}));
          else if(t.startsWith("- "))planChildren.push(new Paragraph({bullet:{level:0},spacing:{after:40},children:[new TextRun(OWN?{text:t.slice(2)}:{text:t.slice(2),size:20,font:FONT})]}));
          else planChildren.push(new Paragraph({spacing:{after:80},children:[new TextRun(OWN?{text:t}:{text:t,size:20,font:FONT})]}));
        });
      }

      // --- Section 2: Graphs (Portrait) ---
      var graphChildren=[];
      graphChildren.push(new Paragraph({pageBreakBefore:true,spacing:{after:200},children:[new TextRun(Object.assign({text:"Financial Graphs",bold:true,size:36,font:FONT},OWN?{}:{color:ACCENT}))]}));

      var CHART_COLORS=["#01236D","#D0B16F","#1B4FA8","#5A6C7E","#5A6C7E","#29384A","#1F7A7C","#B14A38","#5A6C7E","#E3E8F0","#29384A","#E3E8F0","#EAF0F9","#EAF0F9"];

      // Shared axis helper. Always includes zero in the range so negative
      // values sit below the baseline rather than mirroring positives.
      function chartScale(vals,plotTop,plotH){
        var lo=Math.min.apply(null,vals.concat([0]));
        var hi=Math.max.apply(null,vals.concat([0]));
        if(hi===lo)hi=lo+1;
        // Round outward to a tidy step so axis labels read cleanly
        var raw=(hi-lo)/4;
        var mag=Math.pow(10,Math.floor(Math.log(raw)/Math.LN10));
        var step=Math.ceil(raw/mag)*mag;
        if(step<1)step=1;
        lo=Math.floor(lo/step)*step;
        hi=Math.ceil(hi/step)*step;
        return {
          lo:lo, hi:hi, step:step,
          y:function(v){return plotTop+plotH-(v-lo)/(hi-lo)*plotH;}
        };
      }

      // Mirrors axisFmt() used by the on-screen charts so the same values
      // read identically in the app and the Word document.
      function axisLabel(v){
        var a=Math.abs(v);
        var sign=v<0?"-"+CUR:CUR;
        if(a>=1000000)return sign+(a/1000000).toFixed(1).replace(/\.0$/,"")+"m";
        if(a>=10000)return sign+Math.round(a/1000)+"k";
        if(a>=1000)return sign+(a/1000).toFixed(1).replace(/\.0$/,"")+"k";
        return sign+Math.round(a).toLocaleString();
      }

      function drawAxes(ctx,sc,padL,plotTop,plotH,plotW,isCurrency){
        ctx.textAlign="right";
        ctx.font="10px Arial";
        for(var v=sc.lo; v<=sc.hi+sc.step/2; v+=sc.step){
          var y=sc.y(v);
          ctx.strokeStyle=(Math.abs(v)<sc.step/1000)?"#5A6C7E":"#E3E8F0";
          ctx.lineWidth=1;
          ctx.beginPath();ctx.moveTo(padL,y);ctx.lineTo(padL+plotW,y);ctx.stroke();
          ctx.fillStyle="#5A6C7E";
          ctx.fillText(isCurrency?axisLabel(v):String(Math.round(v)),padL-6,y+3);
        }
      }

      function makeBarChart(title,data,color,negColor,isCurrency){
        var canvas=document.createElement("canvas");
        var W=680,padL=64,padR=28,padT=34,padB=34;
        var plotH=210,plotW=W-padL-padR;
        canvas.width=W;canvas.height=padT+plotH+padB;
        var ctx=canvas.getContext("2d");
        ctx.fillStyle="#ffffff";ctx.fillRect(0,0,W,canvas.height);
        ctx.fillStyle="#01236D";ctx.font="bold 14px Arial";ctx.textAlign="center";
        ctx.fillText(title,W/2,20);

        var vals=data.map(function(d){return d.v;});
        var sc=chartScale(vals,padT,plotH);
        drawAxes(ctx,sc,padL,padT,plotH,plotW,isCurrency!==false);

        var zeroY=sc.y(0);
        var slot=plotW/data.length;
        var barW=Math.max(4,Math.min(34,slot*0.62));
        data.forEach(function(d,i){
          var vy=sc.y(d.v);
          var top=Math.min(zeroY,vy);
          var h=Math.max(1,Math.abs(vy-zeroY));
          var x=padL+i*slot+(slot-barW)/2;
          ctx.fillStyle=d.v<0?(negColor||"#B14A38"):(color||"#01236D");
          ctx.fillRect(x,top,barW,h);
        });

        ctx.strokeStyle="#5A6C7E";ctx.lineWidth=1;
        ctx.beginPath();ctx.moveTo(padL,zeroY);ctx.lineTo(padL+plotW,zeroY);ctx.stroke();

        ctx.fillStyle="#5A6C7E";ctx.font="10px Arial";ctx.textAlign="center";
        data.forEach(function(d,i){
          ctx.fillText(d.l,padL+i*slot+slot/2,padT+plotH+14);
        });
        return canvas.toDataURL("image/png").split(",")[1];
      }

      // Two series on separate scales, matching the on-screen chart: units as
      // plain numbers on the left, sales as currency on the right. The single
      // makeBarChart could only draw one series, which is why Monthly Sales was
      // missing from the Word export.
      function makeDualBarChart(title,data,labelA,colorA,labelB,colorB){
        var canvas=document.createElement("canvas");
        var W=680,padL=64,padR=68,padT=52,padB=34;
        var plotH=210,plotW=W-padL-padR;
        canvas.width=W;canvas.height=padT+plotH+padB;
        var ctx=canvas.getContext("2d");
        ctx.fillStyle="#ffffff";ctx.fillRect(0,0,W,canvas.height);

        ctx.fillStyle="#01236D";ctx.font="bold 14px Arial";ctx.textAlign="center";
        ctx.fillText(title,W/2,20);

        // Legend
        var lgY=34, sw=11;
        ctx.font="11px Arial";
        var wA=ctx.measureText(labelA).width, wB=ctx.measureText(labelB).width;
        var totalW=sw+5+wA+18+sw+5+wB;
        var lx=(W-totalW)/2;
        ctx.fillStyle=colorA;ctx.fillRect(lx,lgY-sw+2,sw,sw);
        ctx.fillStyle="#29384A";ctx.textAlign="left";ctx.fillText(labelA,lx+sw+5,lgY);
        lx+=sw+5+wA+18;
        ctx.fillStyle=colorB;ctx.fillRect(lx,lgY-sw+2,sw,sw);
        ctx.fillStyle="#29384A";ctx.fillText(labelB,lx+sw+5,lgY);

        var scA=chartScale(data.map(function(d){return d.a;}),padT,plotH);
        var scB=chartScale(data.map(function(d){return d.b;}),padT,plotH);

        // Gridlines and left axis (units, plain numbers)
        ctx.textAlign="right";ctx.font="10px Arial";
        for(var v=scA.lo; v<=scA.hi+scA.step/2; v+=scA.step){
          var y=scA.y(v);
          ctx.strokeStyle=(Math.abs(v)<scA.step/1000)?"#5A6C7E":"#E3E8F0";
          ctx.lineWidth=1;
          ctx.beginPath();ctx.moveTo(padL,y);ctx.lineTo(padL+plotW,y);ctx.stroke();
          ctx.fillStyle="#5A6C7E";
          ctx.fillText(String(Math.round(v)),padL-6,y+3);
        }
        // Right axis (sales, currency)
        ctx.textAlign="left";
        for(var v2=scB.lo; v2<=scB.hi+scB.step/2; v2+=scB.step){
          var y2=scB.y(v2);
          ctx.fillStyle="#5A6C7E";
          ctx.fillText(axisLabel(v2),padL+plotW+6,y2+3);
        }

        var slot=plotW/data.length;
        var barW=Math.max(3,Math.min(16,slot*0.34));
        var gap=3;
        data.forEach(function(d,i){
          var cx=padL+i*slot+slot/2;
          var zA=scA.y(0), yA=scA.y(d.a);
          ctx.fillStyle=colorA;
          ctx.fillRect(cx-barW-gap/2,Math.min(zA,yA),barW,Math.max(1,Math.abs(yA-zA)));
          var zB=scB.y(0), yB=scB.y(d.b);
          ctx.fillStyle=colorB;
          ctx.fillRect(cx+gap/2,Math.min(zB,yB),barW,Math.max(1,Math.abs(yB-zB)));
        });

        ctx.strokeStyle="#5A6C7E";ctx.lineWidth=1;
        ctx.beginPath();ctx.moveTo(padL,scA.y(0));ctx.lineTo(padL+plotW,scA.y(0));ctx.stroke();

        ctx.fillStyle="#5A6C7E";ctx.font="10px Arial";ctx.textAlign="center";
        data.forEach(function(d,i){
          ctx.fillText(d.l,padL+i*slot+slot/2,padT+plotH+14);
        });
        return canvas.toDataURL("image/png").split(",")[1];
      }

      function makeLineChart(title,data,color,negColor,isCurrency){
        var canvas=document.createElement("canvas");
        var W=680,padL=64,padR=28,padT=34,padB=34;
        var plotH=210,plotW=W-padL-padR;
        canvas.width=W;canvas.height=padT+plotH+padB;
        var ctx=canvas.getContext("2d");
        ctx.fillStyle="#ffffff";ctx.fillRect(0,0,W,canvas.height);
        ctx.fillStyle="#01236D";ctx.font="bold 14px Arial";ctx.textAlign="center";
        ctx.fillText(title,W/2,20);

        var vals=data.map(function(d){return d.v;});
        var sc=chartScale(vals,padT,plotH);
        drawAxes(ctx,sc,padL,padT,plotH,plotW,isCurrency!==false);

        var zeroY=sc.y(0);
        ctx.strokeStyle="#5A6C7E";ctx.lineWidth=1;
        ctx.beginPath();ctx.moveTo(padL,zeroY);ctx.lineTo(padL+plotW,zeroY);ctx.stroke();

        var slot=plotW/data.length;
        var pts=data.map(function(d,i){
          return {x:padL+i*slot+slot/2, y:sc.y(d.v), v:d.v};
        });
        ctx.strokeStyle=color||"#01236D";ctx.lineWidth=2;
        ctx.beginPath();
        pts.forEach(function(p,i){if(i===0)ctx.moveTo(p.x,p.y);else ctx.lineTo(p.x,p.y);});
        ctx.stroke();
        pts.forEach(function(p){
          ctx.fillStyle=p.v<0?(negColor||"#B14A38"):(color||"#01236D");
          ctx.beginPath();ctx.arc(p.x,p.y,3.5,0,Math.PI*2);ctx.fill();
          ctx.strokeStyle="#ffffff";ctx.lineWidth=1;ctx.stroke();
        });

        ctx.fillStyle="#5A6C7E";ctx.font="10px Arial";ctx.textAlign="center";
        data.forEach(function(d,i){
          ctx.fillText(d.l,padL+i*slot+slot/2,padT+plotH+14);
        });
        return canvas.toDataURL("image/png").split(",")[1];
      }

      // The profit-to-cash bridge, drawn the same way as on screen: one floating
      // bar per step, navy for the two totals, green where cash was added and
      // red where it was taken out. The export redraws every chart rather than
      // screenshotting the page, so a chart added to the app does not reach
      // Word until it is drawn here too. Labels wrap because "Sales not yet
      // collected" does not fit an eighth of 680px on one line.
      function makeWaterfallChart(title,data){
        var canvas=document.createElement("canvas");
        var W=680,padL=64,padR=28,padT=34,padB=52;
        var plotH=210,plotW=W-padL-padR;
        canvas.width=W;canvas.height=padT+plotH+padB;
        var ctx=canvas.getContext("2d");
        ctx.fillStyle="#ffffff";ctx.fillRect(0,0,W,canvas.height);
        ctx.fillStyle="#01236D";ctx.font="bold 14px Arial";ctx.textAlign="center";
        ctx.fillText(title,W/2,20);

        // Both ends of every bar matter, since the bars float.
        var ends=[];
        data.forEach(function(d){ends.push(d.base);ends.push(d.base+d.delta);});
        var sc=chartScale(ends,padT,plotH);
        drawAxes(ctx,sc,padL,padT,plotH,plotW,true);

        var slot=plotW/data.length, bw=Math.min(42,slot*0.62);
        data.forEach(function(d,i){
          var cx=padL+i*slot+slot/2;
          var yTop=sc.y(d.base+d.delta), yBot=sc.y(d.base);
          ctx.fillStyle=d.kind==="total"?"#01236D":(d.kind==="up"?"#1F7A7C":"#B14A38");
          ctx.fillRect(cx-bw/2,yTop,bw,Math.max(1,yBot-yTop));
        });

        ctx.fillStyle="#5A6C7E";ctx.font="9.5px Arial";ctx.textAlign="center";
        data.forEach(function(d,i){
          var cx=padL+i*slot+slot/2, words=d.name.split(" "), line="", lines=[];
          words.forEach(function(w){
            var t=line?line+" "+w:w;
            if(line&&ctx.measureText(t).width>slot-6){lines.push(line);line=w;}
            else line=t;
          });
          if(line)lines.push(line);
          lines.slice(0,3).forEach(function(l,k){ctx.fillText(l,cx,padT+plotH+13+k*11);});
        });
        return canvas.toDataURL("image/png").split(",")[1];
      }

      function makePieChart(title,pieData){
        var total=pieData.reduce(function(s,d){return s+d.v;},0);
        if(!total)return null;
        // Height grows with the legend so many categories never overflow
        var rowH=19, legendTop=44;
        var W=680;
        var H=Math.max(260, legendTop+pieData.length*rowH+24);
        var canvas=document.createElement("canvas");
        canvas.width=W;canvas.height=H;
        var ctx=canvas.getContext("2d");
        ctx.fillStyle="#ffffff";ctx.fillRect(0,0,W,H);
        ctx.fillStyle="#01236D";ctx.font="bold 14px Arial";ctx.textAlign="center";
        ctx.fillText(title,W/2,20);

        var r=Math.min(96,(H-legendTop-30)/2);
        var cx=30+r, cy=legendTop+r+4;
        var angle=-Math.PI/2;
        pieData.forEach(function(d,i){
          var slice=d.v/total*Math.PI*2;
          ctx.fillStyle=CHART_COLORS[i%CHART_COLORS.length];
          ctx.beginPath();ctx.moveTo(cx,cy);
          ctx.arc(cx,cy,r,angle,angle+slice);
          ctx.closePath();ctx.fill();
          ctx.strokeStyle="#ffffff";ctx.lineWidth=1;ctx.stroke();
          angle+=slice;
        });

        var lx=cx+r+34;
        pieData.forEach(function(d,i){
          var y=legendTop+i*rowH;
          ctx.fillStyle=CHART_COLORS[i%CHART_COLORS.length];
          ctx.fillRect(lx,y,11,11);
          ctx.fillStyle="#29384A";ctx.font="11px Arial";ctx.textAlign="left";
          var pct=Math.round(d.v/total*100);
          var label=d.l;
          if(label.length>26)label=label.slice(0,25)+"\u2026";
          ctx.fillText(label,lx+16,y+9);
          ctx.textAlign="right";
          ctx.fillStyle="#5A6C7E";
          ctx.fillText(axisLabel(d.v)+"  "+pct+"%",W-16,y+9);
        });
        return canvas.toDataURL("image/png").split(",")[1];
      }

      if(cfRows&&cfRows.length){
        var npData=cfRows.map(function(r){return{l:shortMonth(r.month),v:r.netProfit||0};});
        var cbData=cfRows.map(function(r){return{l:shortMonth(r.month),v:r.closingBalance||0};});
        var unData=cfRows.map(function(r){return{l:shortMonth(r.month),a:r.units||0,b:r.revenue||0};});
        var expPieRaw=expCats.map(function(c){
          var tot=cfRows.reduce(function(s,r){return s+(r.expDetail&&r.expDetail[c.id]||0);},0);
          return tot>0?{l:c.l,v:tot}:null;
        }).filter(Boolean);
        try{
          // Canvas is 680x278 for bar/line charts. Render at 468pt wide
          // (fits A4 portrait inside 0.5in margins) preserving aspect ratio.
          var CW=680, CH=278, IMG_W=468, IMG_H=Math.round(IMG_W*CH/CW);
          function pushChart(heading,b64,w,h){
            graphChildren.push(new Paragraph({spacing:{after:100},children:[new TextRun(Object.assign({text:heading,bold:true,size:22,font:FONT},OWN?{}:{color:ACCENT}))]}));
            graphChildren.push(new Paragraph({spacing:{after:240},children:[new ImageRun({data:Uint8Array.from(atob(b64),function(ch){return ch.charCodeAt(0);}),transformation:{width:w,height:h},type:"png"})]}));
          }

          pushChart("Units Sold & Monthly Sales",makeDualBarChart("Units Sold & Monthly Sales",unData,"Units Sold","#01236D","Monthly Sales ($)","#1B4FA8"),IMG_W,Math.round(IMG_W*296/CW));

          if(expPieRaw.length){
            var pieRowH=19, pieTop=44;
            var pieCH=Math.max(260,pieTop+expPieRaw.length*pieRowH+24);
            var expImg=makePieChart("Expenses Breakdown",expPieRaw);
            if(expImg)pushChart("Expenses Breakdown",expImg,IMG_W,Math.round(IMG_W*pieCH/CW));
          }

          pushChart("Net Profit / (Loss)",makeLineChart("Net Profit / (Loss)",npData,"#1F7A7C","#B14A38",true),IMG_W,IMG_H);
          pushChart("Closing Bank Balance",makeBarChart("Closing Bank Balance",cbData,"#1F7A7C","#B14A38",true),IMG_W,IMG_H);

          // Mirrors the wfData built in CfCharts. Kept here rather than shared
          // because the chart component is not in scope during the export.
          var wfSum=function(k){return cfRows.reduce(function(a,r){return a+(r[k]||0);},0);};
          var wfProfit=wfSum("netProfit");
          var wfCash=cfRows[cfRows.length-1].closingBalance-cfRows[0].openingBalance;
          var wfSteps=[["Depreciation","depreciation"],["Interest","interestNonCash"],
                       ["Gain on sale","rcGainSale"],["Sales not yet collected","rcDebtors"],
                       ["Stock and suppliers","rcStockCred"],["Costs not yet paid","rcExpTiming"]]
            .map(function(p2){return{name:p2[0],v:wfSum(p2[1])};})
            .filter(function(x){return Math.round(x.v)!==0;});
          var wfOther=Math.round(wfSum("otherTx"));
          if(wfOther!==0)wfSteps.push({name:"Loans, assets and tax",v:wfOther});
          var wfRun=wfProfit;
          var wfData=[{name:"Net profit",base:Math.min(0,wfProfit),delta:Math.abs(wfProfit),kind:"total"}]
            .concat(wfSteps.map(function(x){
              var from=wfRun, to=wfRun+x.v; wfRun=to;
              return {name:x.name,base:Math.min(from,to),delta:Math.abs(to-from),kind:x.v>=0?"up":"down"};
            }))
            .concat([{name:"Cash movement",base:Math.min(0,wfCash),delta:Math.abs(wfCash),kind:"total"}]);
          // Same test as the screen: nothing to bridge when profit is the cash.
          if(Math.abs(wfCash-wfProfit)>=1){
            graphChildren.push(new Paragraph({spacing:{after:60},children:[new TextRun(Object.assign({text:"From Profit to Cash",bold:true,size:22,font:FONT},OWN?{}:{color:ACCENT}))]}));
            graphChildren.push(new Paragraph({spacing:{after:120},children:[new TextRun({text:profitToCashLine(cfRows),size:18,color:"5A6C7E",font:FONT})]}));
            graphChildren.push(new Paragraph({spacing:{after:240},children:[new ImageRun({data:Uint8Array.from(atob(makeWaterfallChart("From Profit to Cash",wfData)),function(ch){return ch.charCodeAt(0);}),transformation:{width:IMG_W,height:Math.round(IMG_W*296/CW)},type:"png"})]}));
          }
        }catch(imgErr){
          graphChildren.push(new Paragraph({children:[new TextRun({text:"(Charts not available in this export)",size:18,color:"6b7280",font:FONT})]}));
        }
      }

      // --- Section 3: Cashflow (Landscape) ---
      var cfChildren=[];
      cfChildren.push(new Paragraph({spacing:{after:200},children:[new TextRun(Object.assign({text:"12-Month Cashflow Forecast",bold:true,size:32,font:FONT},OWN?{}:{color:ACCENT}))]}));
      if(cfRows&&cfRows.length){
        var mos=cfRows.map(function(r){return r.month.replace("Month ","M");});
        // A4 landscape 16838tw - 1440tw margins = 15398tw usable.
        // Label 2200 + 13 x 1015 = 15395tw, so the table fills the page exactly.
        var LBL_W=2200, cw=1015;
        var colWidths=[LBL_W].concat(Array(mos.length+1).fill(cw));
        var TBL_W=LBL_W+cw*(mos.length+1);
        var navy={type:ShadingType.SOLID,color:ACCENT,fill:ACCENT};
        var hBg={type:ShadingType.SOLID,color:"eef1f8",fill:"eef1f8"};
        var bBg={type:ShadingType.SOLID,color:"f9fafb",fill:"f9fafb"};
        function mc(txt,o){o=o||{};return new TableCell({width:{size:o.first?LBL_W:cw,type:WidthType.DXA},margins:{top:20,bottom:20,left:50,right:50},shading:o.sh,children:[new Paragraph({alignment:o.first?AlignmentType.LEFT:AlignmentType.RIGHT,children:[new TextRun({text:String(txt||""),bold:!!o.b,color:o.c||"1a1a1a",size:16,font:FONT})]})]}); }
        function mhr(lbl){var cs=[mc(lbl,{first:true,b:true,c:"01236d",sh:hBg})];mos.forEach(function(){cs.push(mc("",{sh:hBg}));});cs.push(mc("",{sh:hBg}));return new TableRow({children:cs});}
        // opts.plain = render as a plain number (units), not currency
        // opts.noTotal = leave the Total cell blank (averages don't sum meaningfully)
        function mr(lbl,vals,bold,opts){
          opts=opts||{};
          // dp2 keeps the cents on per-unit rows, matching the on-screen table.
          var fmtN2=function(n){var v=Number(n)||0;return(v<0?"-"+CUR:CUR)+Math.abs(v).toLocaleString(undefined,{minimumFractionDigits:2,maximumFractionDigits:2});};
          var f=opts.plain?function(v){return Math.round(v).toLocaleString();}:(opts.dp2?fmtN2:fmtN);
          var tot=vals.reduce(function(s,v){return s+v;},0);
          var s=bold?bBg:undefined;
          var cs=[mc(lbl,{first:true,b:bold,sh:s})];
          vals.forEach(function(v){cs.push(mc(v?f(v):"",{b:bold,c:v<0?"A32D2D":"1a1a1a",sh:s}));});
          var totTxt=opts.noTotal?"":(tot?f(tot):"");
          cs.push(mc(totTxt,{b:true,c:tot<0?"A32D2D":"1a1a1a",sh:s}));
          return new TableRow({children:cs});
        }
        function mrk(lbl,key,bold,opts){return mr(lbl,cfRows.map(function(r){return r[key]||0;}),bold,opts);}
        var hc=[mc("Item",{first:true,b:true,c:"FFFFFF",sh:navy})];
        mos.forEach(function(m){hc.push(mc(m,{b:true,c:"FFFFFF",sh:navy}));});
        hc.push(mc("Total",{b:true,c:"FFFFFF",sh:navy}));
        var tblRows=[new TableRow({children:hc})];
        tblRows.push(mhr("Key Drivers"));
        tblRows.push(mr("Units Sold",cfRows.map(function(r){return r.units||0;}),false,{plain:true}));
        tblRows.push(mr("Avg Price",cfRows.map(function(r){return r.avgPrice||0;}),false,{noTotal:true,dp2:true}));
        tblRows.push(mr("Avg Cost",cfRows.map(function(r){return r.avgCost||0;}),false,{noTotal:true,dp2:true}));
        tblRows.push(mhr("Revenue"));tblRows.push(mrk("Products/Services","revProducts",false));tblRows.push(mrk("Other Revenue","revOther",false));tblRows.push(mrk("Total Revenue","revenue",true));
        tblRows.push(mhr("Cost of Sales"));tblRows.push(mrk("Cost of Sales","cogs",false));tblRows.push(mrk("Gross Profit","grossProfit",true));
        // Percentage row - values are text, and the Total is the margin for the
        // whole year rather than a sum of the monthly percentages.
        (function(){
          var gpT=cfRows.reduce(function(s,r){return s+(r.grossProfit||0);},0);
          var revT=cfRows.reduce(function(s,r){return s+(r.revenue||0);},0);
          var cs=[mc("Gross Profit %",{first:true})];
          cfRows.forEach(function(r){cs.push(mc(gpPct(r.grossProfit,r.revenue),{}));});
          cs.push(mc(gpPct(gpT,revT),{b:true}));
          tblRows.push(new TableRow({children:cs}));
        })();
        tblRows.push(mhr("Expenses"));
        expCats.forEach(function(c){var vs=cfRows.map(function(r){return r.expDetail&&r.expDetail[c.id]||0;});if(vs.some(function(v){return v!==0;}))tblRows.push(mr(c.l,cfRows.map(function(r){return r.expDetail&&r.expDetail[c.id]||0;}),false));});
        tblRows.push(mrk("Total Expenses","totalExpenses",true));
        if(cfRows.some(function(r){return (r.gainOnSale||0)!==0;}))
          tblRows.push(mrk(saleLineLabel(cfRows),"gainOnSale",false));
        tblRows.push(mrk("Net Profit/(Loss)","netProfit",true));
        if(cfRows.some(function(r){return (r.incomeTax||0)!==0;})){
          tblRows.push(mr("Income tax (estimated)",cfRows.map(function(r){return -(r.incomeTax||0);}),false));
          tblRows.push(mrk("Profit after tax","profitAfterTax",true));
        }
        // Profit to cash. The Word table went straight from Net Profit to Other
        // Transactions to Net Cashflow with nothing in between, so the two
        // could not be reconciled on the page - the depreciation add-back and
        // the timing differences were simply missing. The Excel export and the
        // on-screen table have carried this section all along; the document a
        // bank actually reads did not. Same rows, same labels, same order.
        (function(){
          var recon=[
            {k:"depreciation",   l:"Add back depreciation (not paid to anyone)"},
            {k:"rcGainSale",     l:"Take out the gain or loss on sale (the money is in Asset transactions)"},
            {k:"interestNonCash",l:"Add back interest (already in your loan repayment)"},
            {k:"rcDebtors",      l:"Timing: sales not yet collected"},
            {k:"rcStockCred",    l:"Timing: stock bought and suppliers paid"},
            {k:"rcExpTiming",    l:"Timing: running costs not yet paid"}
          ].filter(function(x){return cfRows.some(function(r){return (r[x.k]||0)!==0;});});
          if(!recon.length)return;
          tblRows.push(mhr(cfRows.some(function(r){return (r.incomeTax||0)!==0;})
            ?"Profit to Cash (starting from Net Profit, before income tax)"
            :"Profit to Cash"));
          recon.forEach(function(x){ tblRows.push(mrk(x.l,x.k,false)); });
          tblRows.push(mrk("Cash from trading","cashFromTrading",true));
        })();
        tblRows.push(mhr("Other Transactions"));
        txCats.forEach(function(c){var vs=cfRows.map(function(r){return r.txDetail&&r.txDetail[c.id]||0;});if(vs.some(function(v){return v!==0;}))tblRows.push(mr(txLabel(c,cfRows[0]&&cfRows[0].taxWord),cfRows.map(function(r){return r.txDetail&&r.txDetail[c.id]||0;}),false));});
        tblRows.push(mrk("Total Other Transactions","otherTx",true));
        tblRows.push(mhr("Cashflow"));tblRows.push(mrk("Opening Balance","openingBalance",true,{noTotal:true}));tblRows.push(mrk("Net Cashflow","netCashflow",true));tblRows.push(mrk("Closing Balance","closingBalance",true,{noTotal:true}));
        cfChildren.push(new Table({width:{size:TBL_W,type:WidthType.DXA},columnWidths:colWidths,layout:TableLayoutType.FIXED,rows:tblRows}));
      }

      var doc=new Document({
        styles:OWN?undefined:{default:{document:{run:{font:FONT}}}},
        sections:[
          {properties:{page:{size:PORTRAIT,margin:MARGIN}},children:planChildren.concat(graphChildren)},
          {properties:{page:{size:LANDSCAPE,margin:MARGIN}},children:cfChildren}
        ]
      });
      Packer.toBlob(doc).then(function(blob){
        var url=URL.createObjectURL(blob);
        track("export_word",{});
        var a=document.createElement("a");a.href=url;a.download=(f.bizName||"business").replace(/[^a-z0-9]/gi,"-")+"-plan.docx";
        document.body.appendChild(a);a.click();
        setTimeout(function(){document.body.removeChild(a);URL.revokeObjectURL(url);},1000);
      }).catch(function(err){alert("Error: "+err.message);});
    }
    // Last resort: jsDelivr's UMD build. Success is judged by the global
    // actually being there, not by which event fired - the old chain trusted
    // onload, and a host that returns module source fires load even though
    // nothing usable was defined.
    function tryLastDocxSource(){
      var s3=document.createElement("script");
      s3.src="https://cdn.jsdelivr.net/npm/docx@8.5.0/build/index.umd.js";
      s3.integrity="sha384-4xaIisuLEy2lo2HkB2C4rEf7v8jbTb2kuogX6TkuEt9feTWKBSFSOzsqNNbV+sKh";
      s3.crossOrigin="anonymous";
      s3.onload=function(){
        if(window.docx&&window.docx.Document){buildAndSave();return;}
        alert("The Word library could not be loaded. Your plan is safe - please try again in a few minutes, or use Back up my plan to save a backup in the meantime.");
      };
      s3.onerror=function(){
        alert("The Word library could not be loaded. Your plan is safe - please try again in a few minutes, or use Back up my plan to save a backup in the meantime.");
      };
      document.head.appendChild(s3);
    }
    if(window.docx&&window.docx.Document){
      buildAndSave();
    } else {
      var s=document.createElement("script");
      s.src="https://unpkg.com/docx@8.5.0/build/index.umd.js";
      s.integrity="sha384-4xaIisuLEy2lo2HkB2C4rEf7v8jbTb2kuogX6TkuEt9feTWKBSFSOzsqNNbV+sKh";
      s.crossOrigin="anonymous";
      s.onload=function(){
        if(window.docx&&window.docx.Document){buildAndSave();return;}
        tryLastDocxSource();
      };
      s.onerror=function(){
        tryLastDocxSource();
      };
      document.head.appendChild(s);
    }
  }

  async function generatePlan(){
    // Checked before any loading state is set, so a free user gets the message
    // and stays where they are rather than watching an output pane open and
    // then fail.
    if(!hasAi()){
      aiLockedNotice();
      track("ai_locked",{ai_state:aiAccess(),ai_kind:"generate_plan"});
      return;
    }
    setLoading(true);
    setShowOutput(true);
    setPlanFailed(false);
    setPlanHtml("");try{delete fdRef.current._planHtml;}catch(e){}
    setLoadMsg("Generating your business plan\u2026 0s");
    var genStart=Date.now();
    var genWords=0;
    var genFirstChunkAt=0;
    var genTicker=setInterval(function(){
      var secs=Math.round((Date.now()-genStart)/1000);
      setLoadMsg(genWords>0
        ? "Writing your plan\u2026 "+genWords+" words \u00b7 "+secs+"s"
        : "Generating your business plan\u2026 "+secs+"s");
    },1000);
    var f=fdRef.current;
    // Per-goal execution detail. These fields are captured in Step 4 (and by the
    // AI Suggest button) and are the substance of the "Making it Happen" section.
    var goalsPlanText=goals.map(function(g,i){
      if(!g)return "";
      var h=f["goalHow"+(i+1)]||"";
      var r=f["goalRes"+(i+1)]||"";
      var out=(i+1)+". GOAL: "+g;
      out+="\n   HOW: "+(h||"not specified by the user");
      out+="\n   RESOURCES NEEDED: "+(r||"not specified by the user");
      return out;
    }).filter(Boolean).join("\n")||"Not specified";
    // Send 12-month totals, not the raw stored strings. Passing "M1:0,M2:0,M3:0,
    // M4:200,..." makes the model expand it into one bullet per month, which is
    // noise in a business plan and eats the word budget.
    var cfr=liveRows||[];
    function catTotal(detailKey,id){return cfr.reduce(function(s,r){return s+((r[detailKey]&&r[detailKey][id])||0);},0);}
    function moneyStr(n){var v=Math.round(n);return (v<0?"-"+CUR:CUR)+Math.abs(v).toLocaleString();}
    var expText=expCats.map(function(c){
      var tot=catTotal("expDetail",c.id);
      return tot?c.l+": "+moneyStr(tot):null;
    }).filter(Boolean).join("; ")||"Not specified";
    var totalExp12=expCats.reduce(function(s,c){return s+catTotal("expDetail",c.id);},0);
    if(totalExp12)expText+=" (total "+moneyStr(totalExp12)+" over 12 months)";
    // Direction is spelled out in words, not left to the sign. Given
    // "Asset transactions: $2,000 net" the model wrote "additional outflows
    // include a net $2,000 in asset transactions" - it read a positive number
    // in a section headed "other transactions" as money going out. A minus
    // sign is too small a cue to carry that meaning reliably.
    var txText=txCats.map(function(c){
      var tot=catTotal("txDetail",c.id);
      if(!tot)return null;
      return txLabel(c,taxWordOf(f))+": "+moneyStr(Math.abs(tot))+" net "+(tot>0?"CASH IN (money coming into the business)":"CASH OUT (money leaving the business)");
    }).filter(Boolean).join("; ")||"None";
    // Dates are formatted first because finBits below embeds planDate. When
    // this block sat after finBits, `var` hoisting meant planDate existed but
    // was still undefined, so every prompt carried the literal text
    // "Plan date ...: undefined".
    var MONTH_NAMES=["January","February","March","April","May","June","July","August","September","October","November","December"];
    function fmtMonthYear(v){
      if(!v)return "Not specified";
      var p=String(v).split("-");
      var y=parseInt(p[0]),m=parseInt(p[1]);
      if(!y||!m||m<1||m>12)return "Not specified";
      return MONTH_NAMES[m-1]+" "+y;
    }
    var establishmentDate=fmtMonthYear(f.bizDate);
    var planDate=fmtMonthYear(f.cfStartDate);

    var finBits=["Plan date (month the 12-month cashflow forecast begins): "+planDate,
                 "Opening bank balance: $"+(f.openingBalance||"0")];
    var oOwed=needOneOff(f.openDebtors), oOwing=needOneOff(f.openCreditors),
        oStock=needOneOff(f.openStock),  oGear=needOneOff(f.openAssets);
    if(oOwed||oOwing||oStock||oGear||needOneOff(f.openLoan)){
      finBits.push("The business is already trading. Opening position on the plan date");
      if(oOwed) finBits.push("Owed to the business by customers on day one: $"+oOwed.toLocaleString());
      if(oOwing)finBits.push("Owed by the business to suppliers on day one: $"+oOwing.toLocaleString());
      var oGst=parseSigned(f.openGst);
      if(oGst)finBits.push((oGst>0?"Owed to the tax department on day one, from the last return: $":
                                   "Refund due from the tax department on day one: $")+Math.abs(oGst).toLocaleString());
      if(oStock)finBits.push("Stock already held: $"+oStock.toLocaleString());
      if(oGear) finBits.push("Equipment and vehicles owned, at current value: $"+oGear.toLocaleString());
      var oLoan=needOneOff(f.openLoan);
      if(oLoan)finBits.push("Loans still to repay on day one: $"+oLoan.toLocaleString());
    }
    // Only when the already-trading box is ticked. The field is hidden
    // otherwise, and a value left behind from an earlier tick must not
    // quietly end up in the written plan.
    if(finDetail&&f.equity)finBits.push("Equity: "+f.equity);
    finBits.push("Expenses: "+expText);
    finBits.push("Other transactions: "+txText);
    var finText=finBits.join(" | ");

    // The model used to be told the opening balance, the expense list and
    // nothing else, then asked to describe "the shape of the forecast" and name
    // the month cash looks tight. With no figures it had to invent a pattern,
    // and it invented plausible-sounding seasonality that ran opposite to the
    // actual numbers. Hand it the calculated months instead.
    var mRows=calcCashflow(fdRef.current);
    var monthlyText="", lowIdx=0, minRev=0, maxRev=0;
    if(mRows.length){
      mRows.forEach(function(r,i){
        monthlyText+=r.month+": revenue $"+Math.round(r.revenue)+
          ", net profit $"+Math.round(r.netProfit)+
          ", closing cash $"+Math.round(r.closingBalance)+"\n";
        if(r.closingBalance<mRows[lowIdx].closingBalance)lowIdx=i;
        if(r.revenue<mRows[minRev].revenue)minRev=i;
        if(r.revenue>mRows[maxRev].revenue)maxRev=i;
      });
      var tRev=0,tProf=0,tUnits=0;
      mRows.forEach(function(r){tRev+=r.revenue;tProf+=r.netProfit;tUnits+=r.units;});
      monthlyText="\n\nCALCULATED MONTHLY FORECAST (these are the actual figures in the plan):\n"+monthlyText+
        "Lowest closing cash: "+mRows[lowIdx].month+" at $"+Math.round(mRows[lowIdx].closingBalance)+". "+
        "Weakest revenue month: "+mRows[minRev].month+". Strongest: "+mRows[maxRev].month+".\n"+
        "FORECAST TOTALS - use these, not figures from the market research: "+
        "annual revenue $"+Math.round(tRev)+" | annual net profit $"+Math.round(tProf)+
        " | closing cash $"+Math.round(mRows[mRows.length-1].closingBalance)+
        " | total units "+tUnits+
        " | average selling price $"+mRows[0].avgPrice+" per unit"+
        " | average unit cost $"+mRows[0].avgCost+".";
      var tTax=0;mRows.forEach(function(r){tTax+=r.incomeTax||0;});
      if(tTax)monthlyText+=" Estimated income tax on that profit is $"+Math.round(tTax)+
        ", leaving profit after tax of $"+Math.round(tProf-tTax)+
        ". Treat the income tax figure as an estimate only.";

      // What the business OWNS, at both ends of the forecast. The model was
      // given the day-one value of the equipment and nothing else, so it
      // reported that as what the business holds - while the cashflow showed
      // the written-down figure after a year of depreciation and any sales.
      // Two different, both correct numbers, and no way for the model to know
      // the second one existed. Stock had exactly the same gap.
      var lastRow=mRows[mRows.length-1];
      var nbvAll=assetNbvSeries(mRows);
      var openGear=needOneOff(f.openAssets), closeGear=Math.round(nbvAll[nbvAll.length-1]||0);
      var tDepn=0, assetOut=0, assetIn=0;
      mRows.forEach(function(r){
        tDepn+=r.depreciation||0;
        // What was bought and what was sold, not the netted cash row. A month
        // that does both nets to one figure, and these two lines are given to
        // the AI as fact, so they have to be the real amounts.
        assetOut+=Math.round(r.assetBought||0);
        assetIn+=Math.round(r.assetSold||0);
      });
      if(openGear||closeGear||assetOut||assetIn){
        // Stated as the cashflow now states it: the forecast carries a written
        // down value, so the plan can give one. Still date-stamped, because
        // the figure at the plan date and the figure a year later are both
        // right and adding them together is the mistake to guard against.
        monthlyText+="\n\nEQUIPMENT AND VEHICLES (the cashflow calls this line \"written down value\"). "+
          "These are different figures at different dates and all of them are right, so never give one without saying which date it is, and never add them together:\n"+
          "Value at the plan date: $"+Math.round(openGear).toLocaleString()+"\n"+
          (assetOut?("Bought during the year: $"+Math.round(assetOut).toLocaleString()+"\n"):"")+
          (assetIn?("Sold during the year, for: $"+Math.round(assetIn).toLocaleString()+"\n"):"")+
          (tDepn?("Depreciation charged over the year: $"+Math.round(tDepn).toLocaleString()+" - a cost in the profit figures above, and the reason the closing figure below is lower than the opening one.\n"):"")+
          "Written down value at the END of the forecast: $"+closeGear.toLocaleString()+"\n"+
          "Use ONLY these figures when describing what the business owns. Do not work out a value of your own.";
      }
      var openSt=needOneOff(f.openStock), closeSt=Math.round(lastRow.stockBal||0);
      if(openSt||closeSt){
        monthlyText+="\n\nSTOCK: $"+Math.round(openSt).toLocaleString()+" at the plan date, $"+
          closeSt.toLocaleString()+" at the end of the forecast. The same rule applies - say which date you mean.";
      }
    }
    finText+=monthlyText;

    // The calculated months above show sales climbing, but nothing told the
    // model that the climb is deliberate. It read the quiet early months as a
    // weakness and wrote around them. If the owner has used the build-up
    // helper, say plainly what the build is - read off the twelve months
    // themselves, so a hand edit or a season laid over the top is described as
    // it actually stands rather than as it was first set.
    if(parseFloat(cleanNum(String(f.rampFull||"")))>0){
      var gUnits=Array.from({length:12},function(_,n){
        return parseFloat(cleanNum(String(f["monthlyUnitsM"+(n+1)]||"")))||0;});
      var gMax=Math.max.apply(null,gUnits);
      if(gUnits[0]>0&&gMax>=gUnits[0]*1.15){
        var gHit=0;
        for(var gq=0;gq<12;gq++){ if(gUnits[gq]>=gMax*0.95){gHit=gq;break;} }
        var gM1=cfMonthNum();
        var gHitLabel=gM1?SEAS_LONG[(gM1-1+gHit)%12]:("month "+(gHit+1));
        finText+="\n\nSALES BUILD-UP - state this plainly when describing the forecast: "+
          "sales are forecast to build from about "+Math.round(gUnits[0]).toLocaleString()+" "+unitMany()+
          " in the first month to about "+Math.round(gMax).toLocaleString()+" "+unitMany()+
          " a month by "+gHitLabel+", and to hold around that level. "+
          "The quieter early months are a deliberate build-up to a sustainable trading level, not a downturn. "+
          "Describe them as the time it takes to win customers and fill capacity, and do not apologise for them.";
      }
    }
    var onlineText=onlineCh.map(function(c){return f[c.id]?c.label+": "+f[c.id]:null;}).filter(Boolean).join(", ")||"Not provided";
    var contactText=[f.cName?"Name: "+f.cName:null,f.cEmail?"Email: "+f.cEmail:null,f.cMobile?"Mobile: "+f.cMobile:null].filter(Boolean).join(", ")||"Not provided";
    var legalText=(legalOpts.find(function(o){return o.v===legalStatus;})||{}).l||"Not specified";

    var ctx="You are an expert business consultant helping write a professional business plan.\n\n"+
      "STEP 1 - BUSINESS DETAILS: Business: "+(f.bizName||"")+" | Industry: "+(f.industry||"")+" | Type: "+(f.bizType||"")+" | Stage: "+(f.stage||"")+
      " | Establishment date: "+establishmentDate+
      " | Description: "+(f.description||f.history||"")+" | History: "+(f.history||"")+
      " | Problem solved / gap in the market: "+(f.problem||"")+
      " | Locations: "+(f.locations||"")+" | Team: "+(f.team||"")+
      " | Online: "+onlineText+" | Contact: "+contactText+" | Legal: "+legalText+
      " | IP: "+(f.ip||"")+
      " | Notes: "+(f.extra1||"")+
      "\n\nSTEP 2 - MARKET & CUSTOMERS: Target customer: "+(f.targetCust||"")+" | Current customers: "+(f.currentCust||"")+
      " | Market opportunity: "+(f.marketSize||"")+" | Competitors: "+(f.competitors||"")+
      " | Competitor strengths/weaknesses: "+(f.compStrWeakness||"")+" | Competitive advantage: "+(f.advantage||"")+
      " | Notes: "+(f.extra3||"")+
      "\n\nSTEP 3 - VISION & STRATEGY: Vision: "+(f.vision||"")+" | Position: "+(f.position||"")+" | Values: "+(f.values||"")+
      " | SWOT Strengths: "+(f.swotS||"")+" | Weaknesses: "+(f.swotW||"")+" | Opportunities: "+(f.swotO||"")+" | Threats: "+(f.swotT||"")+
      " | Notes: "+(f.extra2||"")+
      "\n\nSTEP 4 - MAKING IT HAPPEN: Team: "+(f.execTeam||"")+" | New hires: "+(f.execTeamNew||"")+
      " | Marketing: "+(f.execMkt||"")+" | Additional marketing: "+(f.execMktLaunch||"")+
      " | Other (assets/funding): "+(f.execOther||"")+" | Notes: "+(f.extra4||"")+
      " | Estimated extra sales units from goals: "+(f.goalSalesTotal||"0")+" | Estimated extra expenses from goals: $"+(f.goalExpTotal||"0")+
      "\nNUMBER OF GOALS IN THIS PLAN: "+goals.filter(Boolean).length+
      " - never refer to a goal number higher than this, and never name a goal that is not listed below.\n"+
      "PER-GOAL EXECUTION DETAIL (how each goal will be achieved and what it needs):\n"+goalsPlanText+
      "\n\nSTEP 5 - FINANCIAL POSITION: "+finText+
      " | Notes: "+(f.extra5||"")+
      "\n\nDATE TERMINOLOGY - follow exactly:\n"+
      "- Refer to the Step 1 date only as the \"establishment date\" (the month the business was established).\n"+
      "- Refer to the Step 5 date only as the \"plan date\" (the month the 12-month forecast begins).\n"+
      "- Never use the phrase \"launch date\", and never describe either date as a launch.\n"+
      "- If a date is \"Not specified\", simply omit it rather than guessing or inventing one.\n"+
      "- Anything the business OWNS or OWES has a different value at the start and at the end of the forecast. Never state one of those figures without saying which date it is, never use the opening figure to describe where the business ends up, and never add two of them together to make a third.\n"+
      AI_NO_FAKE_SOURCE;

    // The plan is generated in two halves that run in parallel. Netlify caps a
    // synchronous function at 26s, and one call producing the whole plan was
    // hitting that limit and returning a 504. Two smaller calls each finish in
    // roughly half the time, so the total wall time is well inside the cap and
    // there is headroom for longer plans.
    var SHARED_FORMAT=
      "\n\nFORMATTING:\n"+
      "- Use ## for the section headings exactly as given, and ### for subheadings.\n"+
      "- No # headings, no ---, no ** anywhere.\n"+
      "- Write only the sections asked for. Do not add a preamble, a closing summary, or any other section.\n";

    // Section 1 in two requests. 480-620 words in one is the longest single
    // reply left in the plan and the closest to the 26s function cap, and a
    // timeout there loses the section a reader starts with. The split falls
    // where the content already changes gear: the story of the business,
    // then how it is set up. Only the first carries the ## heading, and each
    // is told what the other is covering so neither repeats it.
    var promptA=ctx+
      "\nWrite ONLY the opening of this section:\n"+
      "## 1. Business Details\n\n"+
      "Sections 2, 3, 4 and 5 are being written separately - do not cover the market, customers, competitors, vision, goals or financial position here. "+
      "A second request is covering how the business is set up, its legal status, its intellectual property and where it can be found online, so do not write about those.\n\n"+
      "SECTION 1, OPENING: flowing prose paragraphs, no bullet points, no subheadings. "+
      "Cover what the business does, its stage and establishment date, where it operates and who runs it.\n"+
      "- Where the owner has stated the problem being solved or the gap in the market, open with it, in their terms, before describing what the business does. If they have not stated one, do not invent it.\n"+
      SHARED_FORMAT+
      "- LENGTH: 300-380 words. Write in full, substantive paragraphs - this is a document a bank or investor may read.";

    var promptA1b=ctx+
      "\nWrite ONLY the rest of section 1. Do NOT write a ## heading - the section is already open.\n"+
      "The opening paragraphs are being written separately and already cover what the business does, the problem it solves, its stage, where it operates and who runs it. "+
      "Do not describe any of that again, and do not cover the market, customers, competitors, vision, goals or financial position.\n\n"+
      "SECTION 1, CONTINUED: flowing prose paragraphs, no bullet points, no subheadings. Continue straight on from the opening.\n"+
      "- Cover, where they have been supplied: how the business is set up and its legal status, any intellectual property it owns, and where it can be found online. Weave them into the prose; do not list them.\n"+
      "- If the owner has left notes under Step 1, treat them as part of the brief and reflect what they say.\n"+
      "- If none of these have been supplied, write a short paragraph saying the formal arrangements are still to be settled rather than inventing any.\n"+
      SHARED_FORMAT+
      "- LENGTH: 180-240 words.";

    // Section 2, one request per subsection. Written as one request it asked
    // for 700-900 words, which takes longer to generate than Netlify's 26s
    // function cap allows, so the plan came back as a timeout. Each subsection
    // is its own request now; only the first carries the ## heading.
    function sec2(head, body, words, first){
      return ctx+
        "\nWrite ONLY this part of section 2 of the plan:\n"+
        (first?"## 2. Market & Customers\n\n":"")+
        "### "+head+"\n\n"+
        "The rest of the plan is being written separately. Write ONLY the \""+head+"\" block: "+
        "do not describe the business itself, its vision, its goals or its financial position, and do not write the other subsections of section 2.\n"+
        (first?"":"Do NOT write a ## heading - section 2 is already open. Start at the ### subheading.\n")+
        "Output "+(first?"the ## heading, then ":"")+"the ### "+head+" heading, then prose paragraphs. No bullet points and no further subheadings.\n"+
        body+
        "- If the owner has left notes under Step 2 that belong under "+head+", treat them as part of the brief.\n"+
        SHARED_FORMAT+
        "- LENGTH: "+words+" words. Full, substantive paragraphs - this is a document a bank or investor may read.";
    }
    var promptA2a=sec2("Customers",
      "- Describe the target customer in specific terms - who they are, what they need, and why this business suits them. This is the heart of section 2.\n",
      "300-380", true);
    var promptA2b=sec2("Market Opportunity",
      "- Describe the realistic, addressable market this business can actually reach given its size, stage, locations and resources. Do not quote large total-market figures as if they were reachable.\n",
      "200-260", false);
    var promptA2c=sec2("Competitors",
      "- Cover their strengths AND their weaknesses. Give the strengths genuine weight - do not dismiss competitors or list only their shortcomings. Then explain how this business differs.\n",
      "200-260", false);

    var promptB=ctx+
      "\nWrite ONLY this section:\n"+
      "## 3. Vision & Position\n\n"+
      "Sections 1, 2, 4 and 5 are being written separately - do not repeat the business description, market analysis, goals or financial position here.\n\n"+
      "SECTION 3 REQUIREMENTS - Vision & Position:\n"+
      "- Present Vision, Position Statement and Values as three separate labelled blocks, using these exact ### subheadings in this order:\n"+
      "### Vision\n### Position Statement\n### Values\n"+
      "- Under each, state that element clearly and directly in its own paragraph. Use the wording supplied above as the basis - refine it for clarity but do not replace its meaning or invent new content.\n"+
      "- For Values, present them as a short list of lines starting with - so each value is visible on its own line.\n"+
      "- Do NOT include goals in this section.\n"+
      SHARED_FORMAT+
      "- LENGTH: 260-340 words across the three blocks.";

    // Its own call. Four goals fitted alongside section 3; eight would not, and
    // a single longer request runs past the 26s function limit and returns a
    // timeout rather than a plan.
    // Section 4, a couple of goals per request. The old single request asked
    // for 120-160 words for every goal at once, so a plan with five or six
    // goals ran past the function cap and timed out.
    var goalList=goals.filter(Boolean);
    function goalChunk(from,to,first){
      var mine=goalList.slice(from,to).map(function(g,i){
        var n=from+i+1;
        var h=f["goalHow"+n]||"", r=f["goalRes"+n]||"";
        return "### Goal "+n+": "+g+"\n   HOW: "+(h||"not specified by the user")+
               "\n   RESOURCES NEEDED: "+(r||"not specified by the user");
      }).join("\n");
      return ctx+
        "\nWrite ONLY these goals, as part of section 4 of the plan:\n"+
        (first?"## 4. Goals & Achieving Them\n\n":"")+
        mine+"\n\n"+
        "The rest of the plan, and the other goals, are being written separately. Do not repeat the business description, market analysis, vision or financial position, and do not write any goal not listed immediately above.\n"+
        // Sections 1 and 5 have always said this for their second half. The
        // goal chunks did not, so the model opened section 4 again partway
        // through and the finished plan carried two "4. Goals" headings.
        (first?"":"Do NOT write a ## heading - section 4 is already open. Start at the first ### goal.\n")+
        "- Output "+(first?"the ## heading, then ":"")+"each goal above as its own ### subheading, numbered exactly as given, in the same order.\n"+
        "### Goal N: [short version of the goal]\n"+
        "- Directly under each goal subheading, explain in prose how it will be achieved and what resources it needs, using the HOW and RESOURCES NEEDED supplied for that goal.\n"+
        "- Where a goal's How or Resources says \"not specified by the user\", say briefly that it still needs to be decided rather than inventing detail.\n"+
        "- Do NOT use bullet points or dashes within the goal summaries - prose only.\n"+
        "- Do not write a Team & Resources paragraph; that is written separately.\n"+
        SHARED_FORMAT+
        "- LENGTH: 120-160 words for each of the "+(to-from)+" goals above.";
    }
    var goalPrompts=[];
    for(var gi=0; gi<goalList.length; gi+=2){
      goalPrompts.push(goalChunk(gi,Math.min(gi+2,goalList.length),gi===0));
    }
    if(!goalPrompts.length)goalPrompts.push(goalChunk(0,0,true));
    var promptGoalsTeam=ctx+
      "\nWrite ONLY this closing part of section 4:\n"+
      "### Team & Resources\n\n"+
      "The goals themselves are being written separately - do not list or summarise them again.\n"+
      "- One paragraph under the ### Team & Resources heading covering the team as it stands, any planned hires, marketing support, and the estimated extra expenses from the goals.\n"+
      "- If the estimated extra expenses from goals is $0 but individual goals describe costs, do NOT say there are no additional expenses. Say those costs have not been quantified yet.\n"+
      SHARED_FORMAT+
      "- LENGTH: about 70 words.";

    // Section 5, split in two for the same reason: 600-750 words in one
    // request runs past the function cap. The first half carries the ##
    // heading and the figures that must appear; the second takes the detail.
    var promptCa=ctx+
      "\nWrite ONLY the first half of this section:\n"+
      "## 5. Financial Position\n\n"+
      "The rest of the plan is being written separately - do not repeat the business description, market analysis, vision or goals here. "+
      "Another request is covering cost drivers, the tightest month for cash and what the closing position means, so do not cover those.\n"+
      "SECTION 5, FIRST HALF:\n"+
      "- Output the ## heading, then ### subheadings and prose. Bullet points (lines starting with -) are fine.\n"+
      "- Cover the opening position and the shape of the 12-month forecast.\n"+
      "- Summarise the monthly figures rather than listing all twelve months individually.\n"+
      "- CRITICAL: describe the CALCULATED MONTHLY FORECAST above as it actually is. Do not invent seasonality, "+
      "peaks, troughs or a busy/quiet season that the figures do not show. If revenue rises steadily every month, "+
      "say so; do not claim some months are softer because the industry or the weather suggests they should be.\n"+
      "- MANDATORY: state the annual net profit figure as an amount of money, and say whether monthly net profit rises, falls or holds steady across the year.\n"+
      "- MANDATORY: state the annual revenue figure and the closing cash figure as amounts of money.\n"+
      "- Use the FORECAST TOTALS above for revenue, profit and price. Never quote a price or revenue range from the market research as if it were the forecast.\n"+
      SHARED_FORMAT+
      "- LENGTH: 320-400 words.";

    var promptCb=ctx+
      "\nWrite ONLY the second half of section 5. Do NOT write a ## heading - the section is already open.\n"+
      "The opening position and the shape of the forecast are being written separately - do not repeat them, and do not restate the annual revenue, profit or closing cash totals.\n"+
      "SECTION 5, SECOND HALF:\n"+
      "- Start at a ### subheading. Prose and bullet points (lines starting with -) are both fine.\n"+
      "- Comment on the main cost drivers and on any month where cash looks tight.\n"+
      "- When naming the tightest month for cash, use the month with the lowest closing cash given above, not a guess.\n"+
      "- Say what the closing position means for the business.\n"+
      "- If Other transactions are listed above, describe each one in the direction given (cash in or cash out). Do not describe money coming into the business as an outflow.\n"+
      "- Do not refer to goals by number and do not invent a goal. Sections 3 and 4 are written separately; only the goals listed above exist.\n"+
      SHARED_FORMAT+
      "- LENGTH: 280-350 words.";

    try{
      // Three smaller requests sent together. Each is well inside Netlify's 26s
      // buffered-function limit, so the plan can be far longer than one request
      // could produce before timing out.
      function requestPart(p,tokens){
        return fetch("/api/anthropic",{
          method:"POST",
          headers:aiHeaders(),
          // Its own path to the endpoint, so it needs the currency line too.
          body:JSON.stringify(withCurrency({max_tokens:tokens||1200,messages:[{role:"user",content:p}]}))
        }).then(function(res){
          return res.text().then(function(rawText){
            // Status first. The old order only reached these checks when the
            // body failed to parse - but a 402 comes back as perfectly good
            // JSON, so it fell through to a branch that showed the customer
            // the raw response object instead.
            if(!res.ok){
              if(res.status===402)throw new Error("your access has expired. Verify your email at b-plandiy.com/verify.html to restore it, or renew from $29 - everything you have entered is safe on this device.");
              if(res.status===429)throw new Error("the service is busy just now. Wait a few seconds and try again.");
              if(res.status===413)throw new Error("there is too much text in the plan for one request. Shorten the longest sections a little and try again.");
              if(res.status===504||/timeout/i.test(rawText))throw new Error("the request timed out. Please try again.");
              throw new Error("the AI service is unavailable just now. Your plan is saved - please try again in a few minutes.");
            }
            var data;
            try{ data=JSON.parse(rawText); }
            catch(pe){
              if(/timeout/i.test(rawText))throw new Error("the request timed out. Please try again.");
              throw new Error("the AI service sent back something unreadable. Please try again.");
            }
            if(!data.content)throw new Error("the AI had nothing to return that time. Please try again.");
            return data.content.map(function(x){return x.text||"";}).join("");
          });
        });
      }

      var partsDone=0;
      // One retry per part. The requests are small now, so a timeout is an
      // unlucky slow response rather than a request that was always too big -
      // and with eleven of them, losing the whole plan to one of them would
      // be the common case rather than the rare one.
      function trackPart(p,tokens){
        return requestPart(p,tokens).catch(function(e){
          if(!/timed out|unavailable|nothing to return|unreadable/i.test(e.message||""))throw e;
          return requestPart(p,tokens);
        }).then(function(t){
          partsDone++;
          genWords+=t.split(/\s+/).filter(Boolean).length;
          return t;
        });
      }
      // Ten or so requests rather than five, each small enough to finish well
      // inside the 26s cap. Sent in two waves so a plan with many goals does
      // not open a dozen connections at once and draw a rate limit.
      function wave(jobs){
        return Promise.all(jobs.map(function(j){ return trackPart(j[0],j[1]); }));
      }
      var waveOne=[
        [promptA,700],      // 1. Business Details, the opening
        [promptA1b,520],    // 1. Business Details, how it is set up
        [promptA2a,700],    // 2. Customers
        [promptA2b,520],    // 2. Market Opportunity
        [promptA2c,520],    // 2. Competitors
        [promptB,700]       // 3. Vision & Position
      ];
      var waveTwo=goalPrompts.map(function(gp){ return [gp,700]; })   // 4. the goals, two at a time
        .concat([[promptGoalsTeam,260],                               // 4. Team & Resources
                 [promptCa,800],                                      // 5. first half
                 [promptCb,700]]);                                    // 5. second half
      var one=await wave(waveOne);
      var two=await wave(waveTwo);
      var parts=one.concat(two);
      var text=parts.map(function(p){return p.trim();}).join("\n\n");

      var today=new Date();
      var dateStr=today.getDate()+" "+["January","February","March","April","May","June","July","August","September","October","November","December"][today.getMonth()]+" "+today.getFullYear();
      var html="<div style='text-align:center;padding:24px 0 32px;border-bottom:2px solid #EAF0F9;margin-bottom:28px'>";
      html+="<div style='font-size:26px;font-weight:800;color:#01236D;margin-bottom:8px'>"+escHtml(fdRef.current.bizName||"Business Plan")+"</div>";
      html+="<div style='font-size:16px;font-weight:500;color:#5A6C7E;margin-bottom:6px'>Business Plan and Cashflow Forecast</div>";
      html+="<div style='font-size:13px;color:#5A6C7E'>"+escHtml(dateStr)+"</div>";
      html+="</div>";
      var inList=false;var inOList=false;
      // A section is written in several requests, and a later chunk sometimes
      // re-opens the section it is continuing - producing two "4. Goals"
      // headings with the goals split between them. The prompts now forbid it;
      // this is the backstop, because one stray heading quietly disfigures the
      // finished document and the owner has no way to tell it is not theirs.
      // Matched on the section number, so "4. Goals" is caught as a repeat of
      // "4. Goals & Achieving Them".
      var seenSection={};
      text.trim().split("\n").forEach(function(ln){
        ln=ln.replace(/\*\*/g,"").replace(/^---+\s*$/,"");
        var trimmed=ln.trim();
        if(!trimmed)return;
        if(trimmed.startsWith("## ")){
          var hTxt=trimmed.slice(3).trim();
          var sKey=((hTxt.match(/^(\d+)\s*\./)||[])[1])||hTxt.toLowerCase();
          if(seenSection[sKey])return;          // already opened - drop the repeat
          seenSection[sKey]=true;
          if(inList){html+="</ul>";inList=false;}
          if(inOList){html+="</ol>";inOList=false;}
          html+="<h2 style='font-size:18px;font-weight:700;color:#01236D;margin:28px 0 10px;padding-bottom:5px;border-bottom:2px solid #EAF0F9'>"+escHtml(hTxt)+"</h2>";
        } else if(trimmed.startsWith("### ")){
          if(inList){html+="</ul>";inList=false;}
          if(inOList){html+="</ol>";inOList=false;}
          html+="<h3 style='font-size:14px;font-weight:600;color:#29384A;margin:14px 0 5px'>"+escHtml(trimmed.slice(4))+"</h3>";
        } else if(trimmed.match(/^\d+\.\s/)){
          if(inList){html+="</ul>";inList=false;}
          if(inOList){html+="</ol>";inOList=false;}
          html+="<p style='margin-bottom:5px;line-height:1.7;font-size:14px;padding-left:4px'>"+escHtml(trimmed)+"</p>";
        } else if(trimmed.startsWith("- ")||trimmed.startsWith("* ")||trimmed.startsWith("• ")||(ln.match(/^(\s{2,}|\t)/)&&!trimmed.startsWith("#"))){
          if(inOList){html+="</ol>";inOList=false;}
          if(!inList){html+="<ul style='margin:4px 0 8px;padding-left:20px;list-style-type:disc'>";inList=true;}
          var txt=trimmed.replace(/^[-*•]\s*/,"");
          html+="<li style='font-size:14px;line-height:1.7;color:#29384A;margin-bottom:3px;display:list-item;list-style-type:disc'>"+escHtml(txt)+"</li>";
        } else if(trimmed.startsWith("#")){}
        else{
          if(inList){html+="</ul>";inList=false;}
          if(inOList){html+="</ol>";inOList=false;}
          html+="<p style='margin-bottom:8px;line-height:1.7;font-size:14px'>"+escHtml(trimmed)+"</p>";
        }
      });
      if(inList)html+="</ul>";
      if(inOList)html+="</ol>";
      // Append cashflow table
      var cfRows=liveRows;
      if(cfRows&&cfRows.length){
        html+="<div style='margin-top:36px;border-top:2px solid #EAF0F9;padding-top:24px'>";
        html+="<h2 style='font-size:17px;font-weight:700;color:#01236D;margin-bottom:4px'>Graphs</h2>";
        html+="<p style='font-size:13px;color:#5A6C7E;margin-bottom:16px;font-style:italic'>Units Sold &amp; Monthly Sales, Expenses Breakdown, Net Profit/(Loss) and Closing Bank Balance charts appear below.</p>";
      }
      setPlanHtml(html);
      // Persisted, so a refresh, a back button or a phone backgrounding the tab
      // no longer throws away a generation the customer waited 90 seconds for.
      fdRef.current._planHtml=html;saveToStorage();
      // Word count, not words. How long it took matters because the four calls
      // run against Netlify's 26-second ceiling.
      track("plan_generated",{words:genWords,seconds:Math.round((Date.now()-genStart)/1000)});
    }catch(e){
      track("plan_failed",{reason:String(e&&e.message||"").slice(0,90)});
      // Flagged so downloadWord() refuses - otherwise the error text itself
      // was being written into the Word document as the plan body.
      setPlanFailed(true);
      setPlanHtml("<p style='color:#B14A38'>Could not generate the plan: "+escHtml(e.message)+"</p><p style='color:#5A6C7E'>Your information is safe. Please press Generate Business Plan to try again.</p>");
    }
    try{ clearInterval(genTicker); }catch(e){}
    setLoading(false);
  }

  // This used to swallow every error and show the thank-you regardless, so a
  // customer whose feedback vanished was told it had arrived - and so were we.
  // Thirty days of submissions went nowhere before anyone could have noticed.
  async function submitFeedback(){
    setFbLoad(true);
    setFbErr("");
    try{
      var res=await fetch("https://formspree.io/f/mzdngdkg",{
        method:"POST",
        headers:{"Content-Type":"application/json","Accept":"application/json"},
        body:JSON.stringify({
          rating:fbRating+" stars",
          comment:fbText,
          email:fbEmail||"Not provided",
          step:"Step "+(step+1),
          business:fdRef.current.bizName||"Unknown",
          _subject:"B-PlanDIY Feedback - "+fbRating+" stars"
        })
      });
      if(!res.ok){
        var detail="";
        try{
          var j=await res.json();
          if(j&&j.errors&&j.errors.length)detail=j.errors.map(function(x){return x.message;}).join("; ");
        }catch(e2){}
        throw new Error("the form service returned "+res.status+(detail?" - "+detail:""));
      }
      setFbDone(true);
      track("feedback_sent",{stars:fbRating});
    }catch(e){
      // A blocked request throws TypeError with no useful message.
      var m=(e&&e.message)||"";
      setFbErr(/Failed to fetch|NetworkError|Load failed/i.test(m)
        ? "the request was blocked before it left your browser (an ad blocker or privacy extension will do this)"
        : (m||"an unknown error"));
      track("feedback_failed",{});
    }
    setFbLoad(false);
  }

  function dismissStorageNote(){
    seenNoteRef.current=true;
    try{localStorage.setItem("bpd_seen_storage_note","1");}catch(e){}
    setShowStorageNote(false);
  }

  function startOver(skipConfirm){
    if(!skipConfirm&&!window.confirm("Start a new plan?\n\nThis clears everything you have entered. Your access to the app is kept, so you can carry straight on.\n\nIf you have not exported a backup, cancel and do that first."))return;
    fdRef.current={};
    try{localStorage.removeItem(STORAGE_KEY);localStorage.removeItem("bpg_step");}catch(e){}
    setStep(0);setShowOutput(false);setPlanHtml("");setLiveRows([]);
    setLegalStatus("");setGoals(Array(6).fill(""));setTaxReg(false);setBizDate("");setCurrency("$");setCurSym("$");setTaxName("");setBrandLogo("");setBrandColour("");setUseOwnStyles(false);
    window.scrollTo(0,0);
  }

  // For a shared or public computer: removes the plan AND the access token, so
  // nothing of this person is left behind for whoever uses the machine next.
  function clearDevice(skipConfirm){
    // Wording changed when the app became free: clearing no longer locks anyone
    // out of the app, only of the AI features they have paid for.
    if(!skipConfirm&&!window.confirm("Clear everything from this computer?\n\nThis removes your plan and your AI access from this browser. The app and the forecast stay free to use, but to switch the AI features back on you will need to enter your email at b-plandiy.com/verify.html.\n\nUse this on a shared or public computer. Export a backup first if you want to keep your work."))return;
    try{
      localStorage.removeItem(STORAGE_KEY);
      localStorage.removeItem("bpg_step");
      localStorage.removeItem("bpd_access_expiry");
      localStorage.removeItem("bpd_access_token");
      localStorage.removeItem("bpd_seen_welcome");
      localStorage.removeItem("bpd_seen_storage_note");
      localStorage.removeItem("bpd_seen_finances");
      localStorage.removeItem("bpd_intake_done");   // set by earlier builds
      localStorage.removeItem("bpg_admin_msg");
      localStorage.removeItem("bpg_ggc");    // written by earlier builds
    }catch(e){}
    window.location.href="https://b-plandiy.com/";
  }

  function exportData(){
    try{
      // Users were opening the downloaded file expecting a document and getting
      // a File Conversion dialog. Putting instructions in the first lines of the
      // file means anyone who does open it sees an explanation straight away.
      var data={};
      for(var k in fdRef.current){ if(k!=="_README"&&k!=="_HOW_TO_RESTORE") data[k]=fdRef.current[k]; }
      var payload=JSON.stringify(Object.assign({
        _README:"This is a B-PlanDIY backup file. It is not a document - there is nothing to read here.",
        _HOW_TO_RESTORE:"Go to b-plandiy.com/app, click 'Restore my plan' at the bottom of the screen, and choose this file. Do not edit this file."
      },data),null,2);
      var blob=new Blob([payload],{type:"application/octet-stream"});
      var name=(fdRef.current.bizName||"business").replace(/[^a-z0-9]/gi,"-").toLowerCase();
      var stamp=new Date().toISOString().slice(0,10);
      var fname="bplandiy-backup-"+name+"-"+stamp+".json";
      var a=document.createElement("a");
      a.href=URL.createObjectURL(blob);
      a.download=fname;
      document.body.appendChild(a);a.click();
      document.body.removeChild(a);
      setTimeout(function(){URL.revokeObjectURL(a.href);},1000);
      setBackupName(fname);
      setShowBackupHelp(true);
      try{ localStorage.setItem("bpd_last_backup",String(Date.now())); }catch(e){}
      setLastBackup(Date.now());
      track("backup_saved",{});
    }catch(e){alert("Could not create the backup file. Please try again.");}
  }

  function importData(){
    var picker=document.createElement("input");
    picker.type="file";
    // No accept filter - show all files, so backups that lost their .json
    // extension (renamed, or saved as .txt) can still be selected.
    picker.onchange=function(){
      var file=picker.files&&picker.files[0];
      if(!file)return;
      var reader=new FileReader();
      reader.onload=function(){
        try{
          var data=JSON.parse(reader.result);
          if(!data||typeof data!=="object"||Array.isArray(data))throw new Error("bad shape");
          if(!window.confirm("This will replace everything currently in the app with the contents of your backup file. Continue?"))return;
          // Someone restoring a backup has a backup file in their hand, so
          // they already know where their plan lives. Do not explain it.
          seenNoteRef.current=true;
          try{localStorage.setItem("bpd_seen_storage_note","1");}catch(e){}
          delete data._README; delete data._HOW_TO_RESTORE;
          // Backups taken before the registration checkbox existed need the
          // same one-time inference as plans loaded from storage.
          if(data.taxRegistered===undefined){
            data.taxRegistered=((parseFloat(data.taxRate)||0)>0)?"1":"";
          }
          repairMonthGrids(data);
          // Everything that can throw runs FIRST, against a local variable.
          // This used to assign fdRef.current and save before calling
          // calcCashflow - which throws on a backup whose cfStartDate is not a
          // string - so a rejected file had already replaced the customer's
          // plan in storage by the time the catch said "could not be read".
          var newRows=calcCashflow(data);
          var newGoals=Array.from({length:6},function(_,i){return data["goal"+(i+1)]||"";});
          // Only now is the live plan replaced.
          fdRef.current=data;
          if(!saveToStorage()){
            alert("Your backup was loaded, but there was not enough room to save it on this device. Free some space and save a backup before closing this tab.");
          }
          setLiveRows(newRows);
          setGoals(newGoals);
          setLegalStatus(data.legalStatus||"");
          setTaxReg(data.taxRegistered==="1");
          setBizDate(data.bizDate||"");
          setCurrency(data.currencySym);setCurSym(data.currencySym||"$");setTaxName(data.taxName||"");
          setBrandLogo(data.brandLogo||"");setBrandColour(data.brandColour||"");setUseOwnStyles(data.brandOwnStyles==="1");
          setShowDirection(false);setShowOutput(false);
          setFormVer(function(v){return v+1;});
          setStepAndSave(0);
          window.scrollTo(0,0);
          alert("Backup restored successfully.");
        }catch(err){
          alert("That file could not be read. Please choose a backup file created by the Export button.");
        }
      };
      reader.onerror=function(){alert("Could not read that file. Please try again.");};
      reader.readAsText(file);
    };
    picker.click();
  }

  // Shown immediately after a backup is saved. Without this, people open the
  // downloaded file expecting to read it and hit a File Conversion dialog.
  function BackupHelp(){
    var dlgRef=useDialog(showBackupHelp,function(){setShowBackupHelp(false);});
    if(!showBackupHelp)return null;
    // A phone has no "Downloads folder", so telling someone to look in one
    // sends them hunting for something that does not exist. Coarse pointer is
    // the honest test here - it is about the device, not the screen width.
    var onPhone=false;
    try{ onPhone=window.matchMedia&&window.matchMedia("(pointer:coarse)").matches; }catch(e){}
    return (
      <div className="bpd-overlay" role="dialog" aria-modal="true" aria-label="Backup downloaded" style={{position:"fixed",top:0,left:0,right:0,bottom:0,background:"rgba(1,35,109,0.45)",display:"flex",alignItems:"center",justifyContent:"center",padding:16,zIndex:9999}} onClick={function(){setShowBackupHelp(false);}}>
        <div ref={dlgRef} style={{background:"#fff",borderRadius:12,maxWidth:520,width:"100%",padding:"24px 26px",boxShadow:"0 10px 40px rgba(0,0,0,0.25)"}} onClick={function(e){e.stopPropagation();}}>
          <div style={{fontSize:18,fontWeight:700,color:"#01236D",marginBottom:10}}>Backup downloaded</div>
          <div style={{fontSize:15,color:"#29384A",lineHeight:1.6,marginBottom:14}}>
            {onPhone
              ? <span>Your browser has saved a file. On an iPhone look in <strong>Files &rarr; Downloads</strong>; on Android look in <strong>Files</strong> or your browser&rsquo;s downloads list. It is called:</span>
              : <span>Check your <strong>Downloads</strong> folder for:</span>}
            <div style={{background:"#FCFCFA",border:"1px solid #E3E8F0",borderRadius:6,padding:"8px 10px",margin:"8px 0",fontSize:13,wordBreak:"break-all",color:"#01236D"}}>{backupName}</div>
          </div>
          <div style={{background:"#EAF0F9",border:"1px solid #E3E8F0",borderLeft:"4px solid #1B4FA8",borderRadius:6,padding:"12px 14px",marginBottom:16}}>
            <div style={{fontSize:15,fontWeight:700,color:"#01236D",marginBottom:6}}>Please don't try to open this file</div>
            <div style={{fontSize:13,color:"#29384A",lineHeight:1.6}}>
              {onPhone
                ? <span>It isn&rsquo;t a document, so there is nothing to read in it. If you tap it your phone may say it cannot open the file &mdash; that is normal, and the file is still fine.</span>
                : <span>It isn&rsquo;t a document, so there is nothing to read in it. If you double-click it your computer may show a confusing &ldquo;File Conversion&rdquo; window &mdash; just close that window, the file is still fine.</span>}
            </div>
          </div>
          <div style={{fontSize:15,color:"#29384A",lineHeight:1.6,marginBottom:6}}><strong>What to do with it</strong></div>
          <ul style={{margin:"0 0 18px 18px",padding:0,fontSize:13,color:"#29384A",lineHeight:1.7}}>
            {onPhone
              ? <li>Move it somewhere safe &mdash; share it to your cloud drive, or email it to yourself. Files in Downloads can be cleared by the phone.</li>
              : <li>Move it somewhere safe - a documents folder, cloud drive, or email it to yourself.</li>}
            <li>If you ever lose your plan, come back here and click <strong>Restore my plan</strong> at the bottom of the screen, then choose this file.</li>
            <li>Save a fresh backup whenever you make significant changes.</li>
            {onPhone&&<li><strong>Can&rsquo;t find it?</strong> Some apps open links in their own browser, which blocks downloads. Open b-plandiy.com in Safari or Chrome directly and try again.</li>}
          </ul>
          <div style={{borderTop:"1px solid #E3E8F0",marginTop:16,paddingTop:14,display:"flex",justifyContent:"space-between",alignItems:"center",gap:10,flexWrap:"wrap"}}>
            {/* "Clear everything from this device" used to sit here. Offering a
                one-click wipe immediately after telling someone their backup is
                safe - when all we know is that a download started - was the
                shortest path in the app from "everything is fine" to
                "everything is gone". It is still on the banner and in the
                footer, where it is a deliberate act rather than a next step. */}
            <span style={{fontSize:13,color:"#5A6C7E"}}>Once you can see the file, your plan is safe.</span>
            <button style={{fontFamily:"inherit",fontSize:15,fontWeight:700,padding:"10px 22px",borderRadius:6,border:"none",background:"#01236D",color:"#fff",cursor:"pointer"}} onClick={function(){setShowBackupHelp(false);}}>Got it</button>
          </div>
        </div>
      </div>
    );
  }

  // Collapsible section for the Finances step.
  function sumLive(pick){
    return (liveRows||[]).reduce(function(s,r){return s+(pick(r)||0);},0);
  }
  // 12-month total shown beneath a monthly field. Not used for average price,
  // average cost or the tax rate, where summing twelve values is meaningless.
  function AnnualTotal(props){
    if(!liveRows||!liveRows.length)return null;
    var v=props.value||0;
    if(!v&&!props.always)return null;
    return (
      <div style={{fontSize:13,color:"#5A6C7E",marginTop:4,textAlign:"right"}}>
        12-month total: <strong style={{color:v<0?"#B14A38":"#01236D",fontVariantNumeric:"tabular-nums"}}>{props.plain?Math.round(v).toLocaleString():fmt(v)}</strong>
      </div>
    );
  }

  // A goal that has been deleted or blanked leaves its stored line behind.
  // No row is drawn for it, so it would be counted without being visible.
  function goalLives(gi){ return !!String((goals||[])[gi]||"").trim(); }
  // Each entry is {units,start,build}. A plain string is accepted on the way in
  // so the Step 4 AI button, which only knows about units, still works.
  function goalSalesMap(){
    var m={};
    String(fdRef.current.goalSalesLines||"").split("|").filter(Boolean).forEach(function(p){
      var b=p.split(":");
      var i=parseInt(b[0]);
      if(isNaN(i)||!goalLives(i))return;
      m[i]={units:(b[1]||"").trim(),start:(b[2]||"").trim(),build:(b[3]||"").trim()};
    });
    return m;
  }
  function goalSalesRowFor(gi){
    var r=goalSalesMap()[gi];
    return r||{units:"",start:"",build:""};
  }
  function goalSalesFor(gi){ return goalSalesRowFor(gi).units||""; }
  function goalSalesSum(){
    var m=goalSalesMap(),t=0;
    Object.keys(m).forEach(function(k){var n=parseFloat(m[k].units);if(!isNaN(n))t+=n;});
    return t;
  }
  // What the goals actually add INSIDE the twelve months, which is less than
  // the annual total for anything that starts partway through the year.
  function goalUnitsApplied(){
    return goalUnitsSeries(fdRef.current).reduce(function(a,v){return a+v;},0);
  }
  function writeGoalSales(map,remount){
    function norm(v){ return (v&&typeof v==="object")?v:{units:String(v==null?"":v),start:"",build:""}; }
    fdRef.current.goalSalesLines=Object.keys(map)
      .filter(function(k){return goalLives(k)&&String(norm(map[k]).units).length;})
      .map(function(k){var r=norm(map[k]);
        return k+":"+r.units+":"+(r.start||"")+":"+(r.build||"");}).join("|");
    // Mirror the sum so Step 5 and the plan prompt still read one figure.
    var t=0;
    Object.keys(map).forEach(function(k){var n=parseFloat(norm(map[k]).units);if(!isNaN(n))t+=n;});
    fdRef.current.goalSalesTotal=t?String(Math.round(t)):"";
    saveToStorage();refreshLive();
    // Only remount when values are replaced wholesale (the AI button). Doing it
    // on every keystroke destroyed the input the user was typing into.
    if(remount)setGsVersion(function(v){return v+1;});
  }
  function setGoalSalesFor(gi,val){
    fdRef.current.goalSalesFromAI="";   // typed over, so it is the owner's figure now
    var m=goalSalesMap();
    var prev=m[gi]||{start:"",build:""};
    m[gi]={units:String(val).replace(/[^0-9.-]/g,""),start:prev.start||"",build:prev.build||""};
    writeGoalSales(m);
  }
  function setGoalSalesTiming(gi,start,build){
    var m=goalSalesMap();
    var prev=m[gi];
    if(!prev)return;
    m[gi]={units:prev.units,
      start:(start!==undefined?String(start):(prev.start||"")),
      build:(build!==undefined?String(build):(prev.build||""))};
    fdRef.current.goalSalesTimed="1";
    writeGoalSales(m);
    setGsVersion(function(v){return v+1;});
  }
  // A first guess at when each goal's extra sales start, from what the plan
  // already says rather than from nothing. Where the goal has a cost with a
  // start month - a hire, say - the sales follow the month after it, because
  // you pay before you earn. Where it has no such anchor the goals are
  // staggered, which is a placeholder and is labelled as one on screen.
  function suggestedGoalTiming(){
    var m=goalSalesMap();
    var keys=Object.keys(m).filter(function(k){return parseFloat(m[k].units)>0;})
      .sort(function(a,b){return parseInt(a)-parseInt(b);});
    var exp=goalExpMap();
    var out={}, nth=0;
    keys.forEach(function(k){
      var costStart=parseInt((exp[k]||{}).start);
      var st, why;
      if(costStart>=1&&costStart<=12){
        st=Math.min(12,costStart+1);
        why="cost";
      }else{
        st=Math.min(12,3+nth*2);
        why="stagger";
        nth++;
      }
      out[k]={start:st,build:Math.min(3,13-st),why:why};
    });
    return out;
  }
  function applySuggestedGoalTiming(){
    var sug=suggestedGoalTiming();
    var keys=Object.keys(sug);
    if(!keys.length)return;
    var m=goalSalesMap();
    keys.forEach(function(k){
      if(!m[k])return;
      m[k]={units:m[k].units,start:String(sug[k].start),build:String(sug[k].build)};
    });
    fdRef.current.goalSalesTimed="1";
    writeGoalSales(m,true);
  }

  function goalExpMap(){
    var m={};
    String(fdRef.current.goalExpLines||"").split("|").filter(Boolean).forEach(function(p){
      var b=p.split(":");
      if(b.length>=3){
        var gi=parseInt(b[0]);
        // Fourth part is the start month, used for salaries that begin partway
        // through the year. Absent means the whole 12 months.
        if(!isNaN(gi)&&goalLives(gi))m[gi]={id:(b[1]||"").trim(),amt:(b[2]||"").trim(),start:(b[3]||"").trim()};
      }
    });
    return m;
  }
  function goalExpFor2(gi){ return goalExpMap()[gi]||{id:"",amt:"",start:""}; }
  function writeGoalExp(map,remount){
    fdRef.current.goalExpLines=Object.keys(map)
      .filter(function(k){return goalLives(k)&&map[k]&&(map[k].id||String(map[k].amt).length);})
      .map(function(k){return k+":"+map[k].id+":"+map[k].amt+":"+(map[k].start||"");}).join("|");
    saveToStorage();refreshLive();
    if(remount)setGeVersion(function(v){return v+1;});
  }
  function setGoalExpFor(gi,id,amt,start){
    var m=goalExpMap();
    var prev=m[gi]||{};
    m[gi]={id:id,amt:String(amt).replace(/[^0-9.-]/g,""),start:(start!==undefined?start:(prev.start||""))};
    // A start month used to be allowed only on a salary. Rent on a second
    // site, a lease, insurance on a new vehicle, a subscription or launch
    // marketing do not start in month 1 either - and now that a goal's extra
    // SALES can start in month 7, a cost that could only do so if it happened
    // to be a salary was the odd one out. Clearing the category clears the
    // month with it, since there is nothing left for it to describe.
    if(!id)m[gi].start="";
    writeGoalExp(m);
  }
  function goalExpMonthsFor(row){
    var s=parseInt(row.start);
    if(isNaN(s)||s<1||s>12)return 12;
    return 12-s+1;
  }
  // The 12-month cost. A salary starting in month 7 costs half its annual value.
  function goalExpRowCost(row){
    var n=parseFloat(row.amt);
    if(isNaN(n))return 0;
    return n*goalExpMonthsFor(row)/12;
  }
  function goalExpTotalSum(){
    var m=goalExpMap(),t=0;
    Object.keys(m).forEach(function(k){t+=goalExpRowCost(m[k]);});
    return t;
  }
  // Aggregated by category, for the Step 5 summary and the cashflow.
  function goalExpByCategory(){
    var m=goalExpMap(),out={};
    Object.keys(m).forEach(function(k){
      var r=m[k];
      if(r.id)out[r.id]=(out[r.id]||0)+goalExpRowCost(r);
    });
    return out;
  }


  // Both Step 4 carry-over panels sit among a long run of ordinary inputs, and
  // as plain white rows they were easy to scroll straight past - which matters,
  // because an unticked box silently leaves figures out of the forecast. They
  // now carry the gold accent used elsewhere for "read this", label where the
  // numbers came from, and say plainly when they are not being counted.
  function goalPanelShell(on){
    return {border:"1px solid "+(on?"#E3E8F0":"#E3E8F0"),borderLeft:"5px solid #1B4FA8",
      background:on?"#EAF0F9":"#FCFCFA",borderRadius:12,padding:"14px 16px",marginBottom:16,
      boxShadow:"0 1px 3px rgba(41,56,74,0.07)"};
  }
  function GoalPanelEyebrow(){
    return (
      <div style={{fontSize:11,fontWeight:700,color:"#01236D",textTransform:"uppercase",letterSpacing:"0.07em",marginBottom:7}}>
        Carried over from Step 4
      </div>
    );
  }
  function GoalPanelOffNote(){
    return (
      <div style={{fontSize:13,color:"#5A6C7E",marginTop:7,marginLeft:25,lineHeight:1.5}}>
        Not included in your forecast yet &mdash; tick the box above to add it.
      </div>
    );
  }

  // Base expenses, the goal extras, and the total the forecast uses - the Money
  // out counterpart of SalesStack. Per category it would be a wall of tables,
  // so this is the whole expense line, with the goal portion split out. Total
  // comes from the forecast and the base is backed out of it, so the three rows
  // reconcile with the cashflow and with each other.
  function ExpenseStack(){
    var rowsL=liveRows||[];
    if(rowsL.length<12)return null;
    var ser=goalExpSeries(fdRef.current);
    var ex=Array.from({length:12},function(_,i){
      return Math.round(Object.keys(ser).reduce(function(a,id){return a+(ser[id][i]||0);},0));});
    if(!ex.reduce(function(a,v){return a+v;},0))return null;
    var tot=rowsL.map(function(r){return Math.round(r.totalExpenses||0);});
    var base=tot.map(function(v,i){return v-ex[i];});
    var sum=function(a){return a.reduce(function(x,y){return x+y;},0);};
    var lab={fontSize:12,color:"#5A6C7E",padding:"4px 10px 4px 0",textAlign:"left",whiteSpace:"nowrap"};
    var head={fontSize:10.5,color:"#5A6C7E",padding:"3px 6px",textAlign:"right",fontWeight:600,whiteSpace:"nowrap"};
    var cell={fontSize:12,padding:"4px 6px",textAlign:"right",whiteSpace:"nowrap"};
    var bands=[["Base",base,"#29384A",false],["+ Goals",ex,"#1B4FA8",false],["= Total",tot,"#01236D",true]];
    return (<div style={{marginTop:2,marginBottom:16,border:"1px solid #E3E8F0",borderRadius:9,background:"#FCFCFA",padding:"10px 11px"}}>
      <div style={{fontSize:12.5,fontWeight:600,color:"#01236D",marginBottom:6}}>Expenses a month &mdash; base plus goals</div>
      <div style={{overflowX:"auto"}}>
        <table style={{borderCollapse:"collapse",minWidth:"100%"}}>
          <thead><tr>
            <th style={lab}></th>
            {tot.map(function(_,i){return <th key={i} style={head}>{shortMonthFor(i+1)}</th>;})}
            <th style={Object.assign({},head,{borderLeft:"1px solid #E3E8F0"})}>Year</th>
          </tr></thead>
          <tbody>
            {bands.map(function(b,ri){
              var strong=b[3]?{fontWeight:700}:null;
              return (<tr key={ri} style={b[3]?{borderTop:"1px solid #E3E8F0"}:null}>
                <td style={Object.assign({},lab,b[3]?{fontWeight:700,color:"#01236D"}:null)}>{b[0]}</td>
                {b[1].map(function(v,i){return <td key={i} style={Object.assign({},cell,{color:b[2]},strong)}>{fmt(v)}</td>;})}
                <td style={Object.assign({},cell,{color:b[2],borderLeft:"1px solid #E3E8F0",fontWeight:700})}>{fmt(sum(b[1]))}</td>
              </tr>);
            })}
          </tbody>
        </table>
      </div>
      <div style={{fontSize:11,color:"#5A6C7E",marginTop:7,lineHeight:1.45}}>
        Total is the figure the forecast uses, and includes depreciation and interest. The goal costs are added on top from the month each one starts.
      </div>
    </div>);
  }

  function GoalExpApply(){
    var ser=goalExpSeries(fdRef.current);
    var byCat=goalExpByCategory();
    var rows=Object.keys(byCat).map(function(id){
      return {id:id,amt:byCat[id],ser:ser[id]||Array(12).fill(0)};});
    if(!rows.length)return null;
    // What a category actually costs per month, and from when. The panel used
    // to divide the already-reduced 12-month figure by twelve: a 12,000 salary
    // starting in July showed as "6,000 total, 500 a month" when the forecast
    // charges 1,000 a month for six months. Nothing on screen matched the
    // cashflow, so it is read off the same series the cashflow uses.
    function monthlyNote(a){
      var v=a.map(function(x){return Math.round(x);});
      var nz=[]; v.forEach(function(x,i){ if(x>0)nz.push(i); });
      if(!nz.length)return "";
      var same=nz.every(function(i){return v[i]===v[nz[0]];});
      if(same){
        var st=nz[0]+1;
        return fmt(v[nz[0]])+" a month"+(st>1?(" from "+monthNameFor(st)):", full year");
      }
      var mx=Math.max.apply(null,v), at=0;
      for(var k=0;k<12;k++){ if(v[k]>=mx){ at=k; break; } }
      return "rising to "+fmt(mx)+" a month by "+monthNameFor(at+1);
    }
    // Which goals feed a category, and when each one starts - lost entirely by
    // the aggregation, so a category could say nothing about its own timing.
    function goalsInCat(id){
      var m=goalExpMap();
      return Object.keys(m).filter(function(k){return m[k].id===id&&parseFloat(m[k].amt);})
        .sort(function(a,b){return parseInt(a)-parseInt(b);})
        .map(function(k){
          var st=parseInt(m[k].start);
          return {gi:parseInt(k),amt:parseFloat(m[k].amt),start:(st>=1&&st<=12)?st:1};
        });
    }
    var on=fdRef.current.goalExpApply==="1";
    var total=goalExpTotalSum();
    function labelFor(id){var m=expCats.filter(function(e){return e.id===id;})[0];return m?m.l:id;}
    return (
      <div style={goalPanelShell(on)}>
        {GoalPanelEyebrow()}
        <div style={{display:"flex",alignItems:"center",gap:9}}>
          <input type="checkbox" id="apply-goalExp" checked={on} style={{width:17,height:17,cursor:"pointer",accentColor:GREEN,flexShrink:0}}
            onChange={function(){
              var turningOn=!on;
              fdRef.current.goalExpApply=on?"0":"1";
              if(turningOn){
                setGridChecks(function(pp){
                  var n=Object.assign({},pp);
                  rows.forEach(function(r){
                    var k="goalExpM_"+r.id;
                    fdRef.current[k+"_monthly"]="";
                    n[k]=false;
                  });
                  return n;
                });
              }
              saveToStorage();refreshLive();
            }}/>
          <label htmlFor="apply-goalExp" style={{fontSize:15,color:"#29384A",cursor:"pointer",flex:1,lineHeight:1.45}}>
            Add the extra <strong style={{color:"#01236D"}}>{fmt(total)}</strong> of costs from your Step 4 goals
          </label>
        </div>
        {!on&&GoalPanelOffNote()}
        {on&&(<div style={{marginTop:10}}>
          <div style={{fontSize:13,color:"#5A6C7E",marginBottom:6}}>Added to these expense categories:</div>
          {/* The same suggestion as the Money in panel - it sets the cost month
              and the sales month together, so the two cannot end up saying the
              business earns before it spends. Offered here as well because a
              goal that costs money and adds no sales never appears over there. */}
          <div style={{display:"flex",gap:8,alignItems:"center",flexWrap:"wrap",marginBottom:9}}>
            <button style={gstLoad?suggestBtnBusy:suggestBtn} disabled={gstLoad}
              onClick={function(){suggestGoalSalesTiming();}}>
              {gstLoad?busyLabel("Working on it\u2026"):"Suggest timing with AI"}
            </button>
            <span style={{fontSize:11,color:"#29384A",fontStyle:"italic",flex:"1 1 160px",minWidth:0,lineHeight:1.45}}>Sets the month each goal&rsquo;s spending starts, and when its extra sales follow. Change any month in Step 4.</span>
          </div>
          {!!gstNote&&<div style={{fontSize:12,color:"#5A6C7E",lineHeight:1.55,marginBottom:9}}>{gstNote}</div>}
          {rows.map(function(r,i){
            var gk="goalExpM_"+r.id;
            var ov=fdRef.current[gk]||"";
            var overridden=!!gridChecks[gk]&&String(ov).indexOf("M")>=0;
            var sum=overridden?parseMonthly(ov,0).reduce(function(a,b){return a+(b||0);},0):r.amt;
            var diff=Math.round(sum-r.amt);
            return (
              <div key={i} style={{border:"1px solid #E3E8F0",borderRadius:6,padding:"9px 11px",marginBottom:8,background:"#fff"}}>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"baseline",flexWrap:"wrap",gap:8}}>
                  <span style={{fontSize:13,color:"#01236D",fontWeight:600}}>{labelFor(r.id)}</span>
                  <span style={{fontSize:13,color:"#5A6C7E"}}>
                    12-month total <strong style={{color:"#01236D"}}>{fmt(sum)}</strong>
                    {!overridden&&!!monthlyNote(r.ser)&&<span> &middot; {monthlyNote(r.ser)}</span>}
                  </span>
                </div>
                {!overridden&&(function(){
                  var gl=goalsInCat(r.id);
                  if(gl.length<1)return null;
                  var anyLater=gl.some(function(x){return x.start>1;});
                  if(gl.length===1&&!anyLater)return null;   // nothing to explain
                  return (<div style={{fontSize:12,color:"#5A6C7E",marginTop:5,lineHeight:1.5}}>
                    {gl.map(function(x,n){
                      return (<span key={x.gi}>{n?" \u00b7 ":""}
                        <strong style={{color:"#29384A",fontWeight:600}}>{"Goal "+(x.gi+1)}</strong>
                        {" "+fmt(x.amt/12)+" a month"+(x.start>1?(" from "+monthNameFor(x.start)):"")}
                      </span>);
                    })}
                  </div>);
                })()}
                <div style={{display:"flex",alignItems:"center",gap:8,marginTop:6}}>
                  <input type="checkbox" id={"gx-"+r.id} checked={!!gridChecks[gk]} style={{width:14,height:14,cursor:"pointer",accentColor:GREEN}}
                    onChange={function(){toggleGrid(gk);}}/>
                  <label htmlFor={"gx-"+r.id} style={{fontSize:13,color:"#29384A",cursor:"pointer"}}>Set the monthly amounts myself</label>
                </div>
                {gridChecks[gk]&&<div style={{marginTop:6}}><MonthGrid keyPrefix={gk+"M"} storeKey={gk} fdRef={fdRef} onUpdate={function(){saveToStorage();refreshLive();}} GREEN={GREEN} inp={inp} btnSm={btnSm}/></div>}
                {overridden&&Math.abs(diff)>0&&(
                  <div style={{marginTop:7,fontSize:13,background:"#FDEEEB",border:"1px solid #F2CFC7",borderRadius:6,padding:"7px 10px",color:"#B14A38",lineHeight:1.5}}>
                    Your monthly amounts add up to <strong>{fmt(sum)}</strong>, {fmt(Math.abs(diff))} {diff>0?"more":"less"} than the {fmt(r.amt)} from Step 4. The forecast uses the monthly amounts.
                  </div>
                )}
              </div>
            );
          })}
        </div>)}
      </div>
    );
  }

  // Base sales, the goal extras, and the total the forecast actually uses -
  // three rows across the twelve months. The base and the goal units were two
  // separate grids with nothing anywhere showing them added together, so the
  // only way to see a month's real sales was to open the Cashflow tab. The
  // total is taken from the forecast rather than re-added here, and the base is
  // backed out of it, so these three rows always reconcile with the cashflow
  // and with each other.
  function SalesStack(){
    var rows=liveRows||[];
    if(rows.length<12)return null;
    var gs=goalUnitsSeries(fdRef.current);
    if(!gs.reduce(function(a,v){return a+v;},0))return null;
    var tot=rows.map(function(r){return Math.round(r.units||0);});
    var ex=gs.map(function(v){return Math.round(v);});
    var base=tot.map(function(v,i){return v-ex[i];});
    var sum=function(a){return a.reduce(function(x,y){return x+y;},0);};
    var lab={fontSize:12,color:"#5A6C7E",padding:"4px 10px 4px 0",textAlign:"left",whiteSpace:"nowrap"};
    var head={fontSize:10.5,color:"#5A6C7E",padding:"3px 6px",textAlign:"right",fontWeight:600,whiteSpace:"nowrap"};
    var cell={fontSize:12,padding:"4px 6px",textAlign:"right",whiteSpace:"nowrap"};
    var bands=[["Base",base,"#29384A",false],["+ Goals",ex,"#1B4FA8",false],["= Total",tot,"#01236D",true]];
    return (<div style={{marginTop:2,marginBottom:14,border:"1px solid #E3E8F0",borderRadius:9,background:"#FCFCFA",padding:"10px 11px"}}>
      <div style={{fontSize:12.5,fontWeight:600,color:"#01236D",marginBottom:6}}>{cap1(unitMany())+" a month \u2014 base plus goals"}</div>
      <div style={{overflowX:"auto"}}>
        <table style={{borderCollapse:"collapse",minWidth:"100%"}}>
          <thead><tr>
            <th style={lab}></th>
            {tot.map(function(_,i){return <th key={i} style={head}>{shortMonthFor(i+1)}</th>;})}
            <th style={Object.assign({},head,{borderLeft:"1px solid #E3E8F0"})}>Year</th>
          </tr></thead>
          <tbody>
            {bands.map(function(b,ri){
              var strong=b[3]?{fontWeight:700}:null;
              return (<tr key={ri} style={b[3]?{borderTop:"1px solid #E3E8F0"}:null}>
                <td style={Object.assign({},lab,b[3]?{fontWeight:700,color:"#01236D"}:null)}>{b[0]}</td>
                {b[1].map(function(v,i){return <td key={i} style={Object.assign({},cell,{color:b[2]},strong)}>{v.toLocaleString()}</td>;})}
                <td style={Object.assign({},cell,{color:b[2],borderLeft:"1px solid #E3E8F0",fontWeight:700})}>{sum(b[1]).toLocaleString()}</td>
              </tr>);
            })}
          </tbody>
        </table>
      </div>
      <div style={{fontSize:11,color:"#5A6C7E",marginTop:7,lineHeight:1.45}}>
        Total is the figure the forecast uses. Base is what you entered above; the goal units are added on top from the month each goal starts.
      </div>
    </div>);
  }

  function GoalApply(props){
    var total=parseFloat(fdRef.current[props.totalKey])||0;
    var on=fdRef.current[props.applyKey]==="1";
    var monthly=fdRef.current[props.monthlyKey]||"";
    var overridden=!!gridChecks[props.monthlyKey]&&String(monthly).indexOf("M")>=0;
    var sum=overridden?parseMonthly(monthly,0).reduce(function(a,b){return a+(b||0);},0):total;
    var diff=Math.round(sum-total);
    if(!total)return null;
    // Whether any goal has been given a start month or a build, and what that
    // leaves landing inside the twelve months.
    var timed=!!props.timing&&goalSalesRows(fdRef.current).some(function(r){return r.start>1||r.build>1;});
    var applied=timed?goalUnitsApplied():total;
    return (
      <div style={goalPanelShell(on)}>
        {GoalPanelEyebrow()}
        <div style={{display:"flex",alignItems:"center",gap:9}}>
          <input type="checkbox" id={"apply-"+props.applyKey} checked={on} style={{width:17,height:17,cursor:"pointer",accentColor:GREEN,flexShrink:0}}
            onChange={function(){
              var turningOn=!on;
              fdRef.current[props.applyKey]=on?"0":"1";
              // Start collapsed every time this is switched on. The even spread
              // is the sensible default; setting twelve amounts by hand is the
              // exception, and it should be chosen deliberately rather than
              // inherited from whatever was ticked in an earlier session.
              if(turningOn){
                fdRef.current[props.monthlyKey+"_monthly"]="";
                setGridChecks(function(pp){var n=Object.assign({},pp);n[props.monthlyKey]=false;return n;});
                // An even spread from month 1 says every goal delivers from the
                // first week, which is almost never true. Start from a timing
                // guess built out of what the plan already says, labelled on
                // screen as a placeholder. Only once, and never over timing the
                // owner or the AI has already set.
                if(props.timing&&String(fdRef.current.goalSalesTimed||"")!=="1"){
                  applySuggestedGoalTiming();
                }
              }
              saveToStorage();refreshLive();
            }}/>
          <label htmlFor={"apply-"+props.applyKey} style={{fontSize:15,color:"#29384A",cursor:"pointer",flex:1,lineHeight:1.45}}>
            {props.label} <strong style={{color:"#01236D"}}>{props.money?fmt(total):Math.round(total).toLocaleString()}</strong> from your Step 4 goals
          </label>
        </div>
        {!on&&GoalPanelOffNote()}
        {on&&(<div style={{marginTop:8}}>
          <div style={{fontSize:13,color:"#5A6C7E",marginBottom:6}}>
            {overridden
              ?"Using your monthly amounts below."
              :(timed
                 ?("Timed per goal below \u2014 "+Math.round(applied).toLocaleString()+" "+
                   (props.money?"":"units ")+"land inside the 12 months, of "+
                   Math.round(total).toLocaleString()+" a year once every goal is running.")
                 :"Spread evenly: "+(props.money?fmt(total/12):Math.round(total/12).toLocaleString())+" a month.")}
          </div>
          {props.timing&&!overridden&&(function(){
            // When each goal's extra sales land. The goal COSTS have carried a
            // start month all along; the sales they produce had none, so a goal
            // that does not happen until month 7 still sold from month 1.
            var rows=goalSalesMap();
            var keys=Object.keys(rows).filter(function(k){return parseFloat(rows[k].units)>0;})
              .sort(function(a,b){return parseInt(a)-parseInt(b);});
            if(!keys.length)return null;
            var sug=suggestedGoalTiming();
            var anyStagger=keys.some(function(k){return (sug[k]||{}).why==="stagger";});
            var selS={fontFamily:"inherit",fontSize:12.5,padding:"5px 7px",borderRadius:6,
              border:"1px solid #D8E2F0",background:"#fff",color:"#29384A",cursor:"pointer"};
            return (<div key={"gst-"+gsVersion} style={{background:"#fff",border:"1px solid #E3E8F0",borderRadius:9,padding:"10px 11px",marginBottom:9}}>
              <div style={{fontSize:12.5,fontWeight:600,color:"#01236D",marginBottom:7}}>When do these extra sales land?</div>
              {keys.map(function(k){
                var gi=parseInt(k);
                var r=rows[k];
                var st=parseInt(r.start)||1;
                var bd=Math.min(parseInt(r.build)||1,13-st);
                var g=String(goals[gi]||"");
                return (<div key={k} style={{display:"flex",gap:7,alignItems:"center",flexWrap:"wrap",marginBottom:6}}>
                  <span style={{flex:"1 1 150px",minWidth:0,fontSize:12.5,color:"#29384A",lineHeight:1.4}}>
                    <strong style={{color:"#01236D"}}>{"Goal "+(gi+1)+": "}</strong>
                    {g.length>46?g.slice(0,45)+"\u2026":g}
                    <span style={{color:"#5A6C7E"}}>{" \u2014 "+Math.round(parseFloat(r.units)||0).toLocaleString()+" a year"}</span>
                  </span>
                  <select style={selS} value={String(st)}
                    onChange={function(e){var v=parseInt(e.target.value);
                      setGoalSalesTiming(gi,v,Math.min(bd,13-v));}}>
                    {Array.from({length:12},function(_,n){return n+1;}).map(function(mn){
                      return <option key={mn} value={String(mn)}>{"from "+monthNameFor(mn)}</option>;})}
                  </select>
                  <select style={selS} value={String(bd)}
                    onChange={function(e){setGoalSalesTiming(gi,st,parseInt(e.target.value));}}>
                    {[1,2,3,6,9].filter(function(n){return n<=13-st;}).map(function(n){
                      return <option key={n} value={String(n)}>{n===1?"at full rate":("building over "+n+" months")}</option>;})}
                  </select>
                </div>);
              })}
              <div style={{display:"flex",gap:8,alignItems:"center",flexWrap:"wrap",marginTop:8}}>
                <button style={gstLoad?suggestBtnBusy:suggestBtn} disabled={gstLoad}
                  onClick={function(){suggestGoalSalesTiming();}}>
                  {gstLoad?busyLabel("Working on it\u2026"):"Suggest timing with AI"}
                </button>
                <span style={{fontSize:11,color:"#29384A",fontStyle:"italic",flex:"1 1 150px",minWidth:0,lineHeight:1.45}}>
                  {anyStagger
                    ?"The months below are a placeholder, spaced out so they do not all start at once. Change any of them, or let the AI read your goals."
                    :"Taken from the month each goal\u2019s costs start. Change any of them, or let the AI read your goals."}
                </span>
              </div>
              {!!gstNote&&<div style={{fontSize:12,color:"#5A6C7E",lineHeight:1.55,marginTop:7}}>{gstNote}</div>}
            </div>);
          })()}
          <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:6}}>
            <input type="checkbox" id={"grid-"+props.monthlyKey} checked={!!gridChecks[props.monthlyKey]} style={{width:14,height:14,cursor:"pointer",accentColor:GREEN}}
              onChange={function(){toggleGrid(props.monthlyKey);}}/>
            <label htmlFor={"grid-"+props.monthlyKey} style={{fontSize:13,color:"#29384A",cursor:"pointer"}}>Set the monthly amounts myself</label>
          </div>
          {gridChecks[props.monthlyKey]&&<MonthGrid keyPrefix={props.monthlyKey+"M"} storeKey={props.monthlyKey} fdRef={fdRef} onUpdate={function(){saveToStorage();refreshLive();}} GREEN={GREEN} inp={inp} btnSm={btnSm}/>}
          {overridden&&Math.abs(diff)>0&&(
            <div style={{marginTop:8,fontSize:13,background:"#FDEEEB",border:"1px solid #F2CFC7",borderRadius:6,padding:"8px 10px",color:"#B14A38",lineHeight:1.5}}>
              Your monthly amounts add up to <strong>{props.money?fmt(sum):Math.round(sum).toLocaleString()}</strong>, which is {props.money?fmt(Math.abs(diff)):Math.abs(diff).toLocaleString()} {diff>0?"more":"less"} than the {props.money?fmt(total):Math.round(total).toLocaleString()} from Step 4. The forecast uses the monthly amounts.
            </div>
          )}
        </div>)}
      </div>
    );
  }

  function FinWarn(props){
    if(!props.show)return null;
    return (
      <div style={{display:"flex",gap:8,alignItems:"flex-start",background:"#EAF0F9",border:"1px solid #E3E8F0",borderLeft:"4px solid #1B4FA8",borderRadius:6,padding:"9px 12px",marginTop:8,marginBottom:4}}>
        <span style={{fontSize:13,lineHeight:1.5,color:"#29384A"}}>{props.children}</span>
      </div>
    );
  }
  // Months where the unit cost is at or above the sale price - every sale in
  // those months makes a loss before any expenses are counted.
  function lossMakingMonths(){
    return (liveRows||[]).filter(function(r){
      // Both figures must be present, or the warning fires while the form is
      // still being filled in and a blank price reads as a zero-price sale.
      return (r.units||0)>0 && (r.avgCost||0)>0 && (r.avgPrice||0)>0 && (r.avgCost||0)>=(r.avgPrice||0);
    });
  }

  // Live result of what has been entered so far. Without this you fill in ~33
  // numbers with no feedback until you switch to the Cashflow tab.
  // Labels the dropdown with real months when a cashflow start date is set.
  function monthNameFor(m){
    var SM=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
    var p=String(fdRef.current.cfStartDate||"").split("-");
    var y=parseInt(p[0]),sm=parseInt(p[1]);
    if(!y||!sm||sm<1||sm>12)return "month "+m;
    var idx=(sm-1+(m-1))%12;
    var yr=y+Math.floor((sm-1+(m-1))/12);
    return SM[idx]+" "+String(yr).slice(2);
  }

  // Compact version for tight grids: real months once a cashflow start date is
  // set, M1..M12 until then. Matches the labelling MonthGrid uses.
  function shortMonthFor(m){
    var SM=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
    var p=String(fdRef.current.cfStartDate||"").split("-");
    var y=parseInt(p[0]),sm=parseInt(p[1]);
    if(!y||!sm||sm<1||sm>12)return "M"+m;
    var idx=(sm-1+(m-1))%12;
    var yr=y+Math.floor((sm-1+(m-1))/12);
    return SM[idx]+" "+String(yr).slice(2);
  }

  // Storage key per category. xTeam keeps its original key so existing plans
  // and backups keep working.
  function peopleKey(cat){ return cat==="xTeam"?"teamLines":cat+"Lines"; }
  function teamRows(cat){
    var rows=String(fdRef.current[peopleKey(cat)]||"").split("|").filter(Boolean).map(function(p){
      var b=p.split(":");
      // "name:amount:startMonth" - older two-part rows default to month 1
      return {name:(b[0]||"").trim(),amt:(b[1]||"").trim(),start:(b[2]||"").trim()};
    });
    return rows.length?rows:[{name:"",amt:"",start:""}];
  }
  function writeTeamRows(cat,rows,remount){
    fdRef.current[peopleKey(cat)]=rows.filter(function(r){return r.name||r.amt;})
      .map(function(r){return r.name.replace(/[:|]/g,"")+":"+r.amt+":"+(r.start||"");}).join("|");
    saveToStorage();refreshLive();
    if(remount)setAvgSalesVer(function(v){return v+1;});
  }
  // Months this person is actually paid within the 12-month forecast. Blank
  // start means they are there from the beginning, so the full year.
  function teamMonths(r){
    var s=parseInt(r.start);
    if(isNaN(s)||s<1||s>12)return 12;
    return 12-s+1;
  }
  // The amount entered is an annual salary, so a mid-year start is pro-rated.
  function teamRowCost(r){
    var n=parseFloat(r.amt);
    if(isNaN(n))return 0;
    return n*teamMonths(r)/12;
  }
  // Cost in each of the 12 months. A flat annual-total-over-12 would put a
  // later hire's salary into months they are not employed, which is exactly
  // what a cashflow forecast needs to get right.
  function teamMonthlyCosts(cat){
    var rows=teamRows(cat);
    return Array.from({length:12},function(_,i){
      var m=i+1;
      return rows.reduce(function(s,r){
        var n=parseFloat(r.amt);
        if(isNaN(n))return s;
        var st=parseInt(r.start);
        if(isNaN(st)||st<1||st>12)st=1;
        return s+(m>=st?n/12:0);
      },0);
    });
  }
  function teamCostsVary(cat){
    var a=teamMonthlyCosts(cat).map(function(v){return Math.round(v);});
    return a.some(function(v){return v!==a[0];});
  }

  function teamAnnualTotal(cat){
    return teamRows(cat).reduce(function(s,r){return s+teamRowCost(r);},0);
  }
  function goalTeamHires(cat){
    var m=goalExpMap(),out=[];
    Object.keys(m).forEach(function(k){
      var r=m[k];
      if(r.id===cat&&parseFloat(r.amt))out.push({goal:parseInt(k),row:r});
    });
    return out;
  }

  // Shared by Team and Contractors - same shape, different wording.
  var PEOPLE_CATS={
    xTeam:{word:"team member",   instr:"List each person and their annual salary. If someone starts partway through, set their start month and we will only count the months they are paid."},
    xCon: {word:"contractor",    instr:"List each contractor and what they will be paid over a full year. If one starts partway through, set their start month and we will only count the months they are engaged."}
  };
  function speechSupported(){
    try{ return !!(window.SpeechRecognition||window.webkitSpeechRecognition); }catch(e){ return false; }
  }
  function bumpVoice(id){
    setVoiceVer(function(p){var n=Object.assign({},p);n[id]=(n[id]||0)+1;return n;});
  }
  function stopRecording(){
    try{ if(recRef.current){recRef.current.stop();recRef.current=null;} }catch(e){}
    setRecKey("");
  }
  function startRecording(id){
    var SR=window.SpeechRecognition||window.webkitSpeechRecognition;
    if(!SR)return;
    stopRecording();
    var r=new SR();
    // Follow the browser rather than assuming a New Zealand speaker - an accent
    // model matched to the wrong country transcribes noticeably worse. Falls
    // back to en-NZ, and to plain English if the browser reports a non-English
    // locale, since the prompts and the app are English throughout.
    var lang="en-NZ";
    try{
      var nav=navigator.language||"";
      if(/^en/i.test(nav))lang=nav;
      else if(nav)lang="en";
    }catch(e){}
    r.lang=lang;
    r.continuous=true;
    r.interimResults=false;
    r.onresult=function(ev){
      var said="";
      for(var i=ev.resultIndex;i<ev.results.length;i++){
        if(ev.results[i].isFinal)said+=ev.results[i][0].transcript;
      }
      if(!said.trim())return;
      // Append rather than replace, so a second burst of dictation adds to what
      // is already there instead of wiping it.
      var cur=fdRef.current[id]||"";
      fdRef.current[id]=(cur?cur.replace(/\s*$/,"")+" ":"")+said.trim();
      saveToStorage();
      bumpVoice(id);
    };
    r.onerror=function(){ stopRecording(); };
    r.onend=function(){ setRecKey(""); recRef.current=null; };
    recRef.current=r;
    setRecKey(id);
    try{ r.start(); }catch(e){ stopRecording(); }
  }

  async function tidyField(id){
    var cur=(fdRef.current[id]||"").trim();
    if(!cur)return;
    setTidyKey(id);
    setUndoText(function(p){var n=Object.assign({},p);n[id]=cur;return n;});
    var prompt="The text below was dictated by a business owner, so it may be unpunctuated and contain filler words.\n\n"+
      "Rewrite it as clear, well-punctuated prose.\n"+
      "- Keep the meaning, the facts and the person's own voice. Do not add anything they did not say.\n"+
      "- Remove filler like um, uh, you know, sort of, basically.\n"+
      "- Fix sentence breaks, capitals and punctuation.\n"+
      "- Keep it about the same length. Do not summarise.\n"+
      "- Reply with the tidied text only. No preamble, no quotation marks.\n"+
      AI_NO_MARKDOWN+"\n"+
      "THE TEXT:\n"+cur;
    try{
      var data=await aiFetch({max_tokens:900,messages:[{role:"user",content:prompt}]});
      if(data.content){
        var out=aiText(data);
        if(out){ fdRef.current[id]=out; saveToStorage(); bumpVoice(id); }
      }
    }catch(e){}
    setTidyKey("");
  }
  function undoTidy(id){
    var prev=undoText[id];
    if(prev===undefined)return;
    fdRef.current[id]=prev;
    saveToStorage();
    bumpVoice(id);
    setUndoText(function(p){var n=Object.assign({},p);delete n[id];return n;});
  }

  // Row of controls under a long text field.
  function VoiceTools(id){
    var has=!!(fdRef.current[id]||"").trim();
    var listening=recKey===id;
    var tidying=tidyKey===id;
    var canUndo=undoText[id]!==undefined;
    var btn={fontFamily:"inherit",fontSize:13,fontWeight:600,padding:"5px 10px",borderRadius:6,border:"1px solid #E3E8F0",background:"#fff",color:"#29384A",cursor:"pointer"};
    return (
      <div style={{display:"flex",gap:6,flexWrap:"wrap",alignItems:"center",marginTop:5}}>
        {speechSupported()&&(
          <button style={listening?Object.assign({},btn,{background:"#B14A38",color:"#fff",border:"none"}):btn}
            onClick={function(){ listening?stopRecording():startRecording(id); }}>
            {listening?"\u25A0 Stop":"\uD83C\uDFA4 Speak"}
          </button>
        )}
        {has&&(
          <button style={tidying?Object.assign({},btn,{background:"#01236D",color:"#fff",border:"none"}):btn}
            onClick={function(){ if(!tidying)tidyField(id); }} disabled={tidying}>
            {tidying?"Tidying\u2026":"\u2728 Tidy this up"}
          </button>
        )}
        {canUndo&&!tidying&&(
          <button style={btn} onClick={function(){undoTidy(id);}}>Undo tidy</button>
        )}
        {has&&(
          <button style={Object.assign({},btn,{color:"#5A6C7E"})}
            onClick={function(){ if(window.confirm("Clear this field?")){fdRef.current[id]="";saveToStorage();bumpVoice(id);} }}>Clear</button>
        )}
        {listening&&<span style={{fontSize:11,color:"#B14A38"}}>Listening&hellip; speak now</span>}
      </div>
    );
  }

  // Suggests the running cost base. Two things it must not do: duplicate costs
  // the Step 4 goals already contribute to the same categories, and hand back a
  // flat monthly figure for Team or Contractors - those two are built from
  // named people with start months, so they are suggested as rows for the
  // people helper instead.
  // The health check.
  //
  // The AI writes the plan up and never once says "this does not add up". This
  // is the part a chartered accountant would actually do: read the forecast and
  // say what would worry them.
  //
  // Every figure it reasons from is computed here and handed over. The whole
  // history of this generator is that wherever the prompt leaves a gap, the
  // model fills it with something plausible - so it is given the drawings
  // position, the unremitted tax, the tightest month and the goal costs as
  // facts, and told to use nothing else.
  var hcState=useState("");var hcText=hcState[0];var setHcText=hcState[1];
  var hcLoadState=useState(false);var hcLoad=hcLoadState[0];var setHcLoad=hcLoadState[1];

  function healthFacts(){
    var rows=liveRows||[];
    if(!rows.length)return null;
    var f=fdRef.current;
    function sum(k){return rows.reduce(function(a,r){return a+(r[k]||0);},0);}
    function txSum(id){return rows.reduce(function(a,r){return a+((r.txDetail&&r.txDetail[id])||0);},0);}
    var rev=sum("revenue"), cogs=sum("cogs"), exp=sum("totalExpenses"), prof=sum("netProfit");
    var low=rows[0], lowI=0;
    rows.forEach(function(r,i){ if((r.closingBalance||0)<(low.closingBalance||0)){low=r;lowI=i;} });
    var neg=rows.filter(function(r){return (r.closingBalance||0)<0;});
    var taxColl=txSum("txTaxColl"), taxCred=txSum("txTaxCred"), taxPaid=txSum("txTax");
    var unremitted=taxColl+taxCred+taxPaid;      // cred and paid are negative
    var drawings=txSum("txDraw");
    var wages=rows.reduce(function(a,r){return a+((r.expDetail&&r.expDetail.xTeam)||0);},0);
    var goalUnits=parseFloat(f.goalSalesTotal)||0;
    var goalExp=parseFloat(f.goalExpTotal)||0;
    var goalExpApplied=f.goalExpApply==="1";
    var mkt=rows.reduce(function(a,r){return a+((r.expDetail&&r.expDetail.xMkt)||0);},0);
    // Income tax. The forecast has worked this out all along when a rate is
    // entered, but healthFacts never collected it, so the review was told
    // unconditionally that there was none - and advised the owner to subtract
    // tax that had already been subtracted.
    var incTax=sum("incomeTax");
    var incTaxRate=parseFloat(f.incTaxRate||0)||0;
    var incTaxAside=String(f.incTaxAside||"")==="1";
    var taxAside=rows[rows.length-1].taxReserve||0;
    var firstRev=rows[0].revenue||0, lastRev=rows[rows.length-1].revenue||0;
    var growth=firstRev>0?Math.round(((lastRev/firstRev)-1)*100):0;
    var monthlyFixed=rows.length?Math.round(exp/rows.length):0;
    var gp=rev-cogs;
    var gpPct=rev>0?Math.round(gp/rev*1000)/10:0;
    var beUnits=null;
    var price=rows[0].avgPrice||0, unitCost=rows[0].avgCost||0;
    if(price>unitCost&&price>0)beUnits=Math.ceil(monthlyFixed/(price-unitCost));
    return {
      cur:CUR, rev:rev, cogs:cogs, exp:exp, prof:prof, gpPct:gpPct,
      opening:rows[0].openingBalance||0, closing:rows[rows.length-1].closingBalance||0,
      lowMonth:low.month, lowCash:low.closingBalance||0, lowIsFirst:lowI===0,
      negMonths:neg.length, negFirst:neg.length?neg[0].month:"",
      taxColl:taxColl, taxCred:Math.abs(taxCred), taxPaid:Math.abs(taxPaid), unremitted:unremitted,
      drawings:drawings, wages:wages, mkt:mkt, growth:growth,
      goalUnits:goalUnits, goalExp:goalExp, goalExpApplied:goalExpApplied,
      beUnits:beUnits, monthlyFixed:monthlyFixed,
      incTax:incTax, incTaxRate:incTaxRate, incTaxAside:incTaxAside, taxAside:taxAside,
      bizType:f.bizType||"", goalUnitsAI:String(f.goalSalesFromAI||"")==="1",
      startFiguresAI:String(f.startFiguresFromAI||"")==="1",
      months:rows.length, taxName:taxLabel(), taxRate:activeTaxRate()
    };
  }

  async function runHealthCheck(){
    var h=healthFacts();
    if(!h){ aiNotify("Enter your figures in the Details tab first, then run the check."); return; }
    setHcLoad(true); setHcText("");
    function m(n){ return h.cur+Math.round(n).toLocaleString(); }
    var prompt="You are a chartered accountant reviewing a small business owner's own 12-month forecast, for them - not for a bank. "+
      "Be useful, specific and straight with them. You are on their side: the job is to make the plan survive contact with reality, not to talk them out of it.\n\n"+
      "THE FORECAST, AS CALCULATED (use these figures and no others):\n"+
      "Revenue "+m(h.rev)+" | Cost of sales "+m(h.cogs)+" | Gross margin "+h.gpPct+"%\n"+
      "Operating expenses "+m(h.exp)+" ("+m(h.monthlyFixed)+" a month) | Net profit "+m(h.prof)+"\n"+
      "Opening cash "+m(h.opening)+" | Closing cash "+m(h.closing)+"\n"+
      "Lowest cash: "+h.lowMonth+" at "+m(h.lowCash)+(h.lowIsFirst?" (the first month)":"")+"\n"+
      (h.negMonths?("Cash goes NEGATIVE in "+h.negMonths+" month(s), first in "+h.negFirst+"\n"):"Cash never goes negative.\n")+
      "Revenue in the final month is "+h.growth+"% above the first month.\n"+
      (h.beUnits?("Break-even is about "+h.beUnits+" units a month at the current price and cost.\n"):"")+
      (h.taxRate>0?(h.taxName+": "+m(h.taxColl)+" received from customers, "+m(h.taxCred)+" paid to suppliers, "+m(h.taxPaid)+" remitted within the year. "+
        m(h.unremitted)+" of "+h.taxName+" is still sitting in the bank at year end and will fall due after it.\n"):(h.taxName+" is not registered, so no tax is in the forecast.\n"))+
      (h.incTaxRate>0
        ?("Income tax IS in this forecast at "+h.incTaxRate+"%: "+m(h.incTax)+" over the year, leaving "+m(h.prof-h.incTax)+" after tax. "+
          (h.incTaxAside?("It is being set aside - "+m(h.taxAside)+" at year end - so the closing cash above is already clear of it.")
                        :"It is NOT being set aside, so the cash to pay it is still inside the closing cash above.")+"\n")
        :"Income tax is NOT in this forecast - no rate has been entered.\n")+
      "Legal structure: "+(fdRef.current.bizType||"not specified")+"\n"+
      "Owner drawings in the forecast: "+(h.drawings<0?m(Math.abs(h.drawings))+" over the year":"NONE - the owner takes nothing out all year")+"\n"+
      "Wages/salaries in the forecast: "+(h.wages>0?m(h.wages):"none")+"\n"+
      "Marketing spend: "+(h.mkt>0?m(h.mkt)+" over the year":"none")+"\n"+
      (h.goalUnits?("The plan's goals are assumed to add "+Math.round(h.goalUnits)+" extra units"+
        (h.goalUnitsAI?" [SUGGESTED BY THIS APP, accepted by the owner]":"")+".\n"):"")+
      (h.startFiguresAI?"The price, unit cost and volume were [SUGGESTED BY THIS APP, accepted by the owner].\n":"")+
      (h.goalExp>0&&!h.goalExpApplied?("The goals carry about "+m(h.goalExp)+" of costs that are NOT included in the expenses above.\n"):"")+
      "\nWrite a short review for the owner.\n\n"+
      "Rules:\n"+
      ((fdRef.current.needCapital||fdRef.current.needIncome)?(
        "\nWHAT THE OWNER SAYS THEY NEED (their words, which may be a year or a month - read it as written):\n"+
        (fdRef.current.needCapital?("To start or grow the business: "+fdRef.current.needCapital+"\n"):"")+
        (fdRef.current.needIncome?("To earn from the business: "+fdRef.current.needIncome+"\n"):"")+
        "- Say plainly whether these figures deliver that. Compare like with like: drawings are not an expense, so net profit is what is available to pay the owner, before tax. If it falls short, say by how much.\n"
      ):"")+
      "- Open with one sentence on what the forecast shows overall, then one short line on what these figures do genuinely support. Only what the figures show - no flattery and no encouragement, but do not skip it either: a review that lists nothing but risks is not a fair reading of a plan that works.\n"+
      "- Then give up to four things to look at, most important first, as a numbered list. Each one: what the issue is, the figure that shows it, and what to do about it. Two to three sentences each. Give fewer if the figures do not support more - three real points beat five padded ones.\n"+
      "- Quote the figures above exactly. Never estimate, never invent a benchmark, never cite a statistic or a source.\n"+
      "- Raise only what these figures support. If the forecast is genuinely sound, say so and give fewer concerns rather than padding the list.\n"+
      (h.incTaxRate>0
        ?("- Income tax is ALREADY in these figures. Do not tell the owner that tax is still to come, and do not tell them to subtract it again - that is the single easiest way to lose their trust in the whole review."+
          (h.incTaxAside?"":" The fair point to make is that the cash to pay it is still sitting in the bank balance, so that balance is not all theirs.")+"\n")
        :("- This forecast contains no income tax. If the business makes a profit, say that tax on it is still to come and is not in these figures. Say whose liability it is, from the legal structure above: a company pays it itself, while a sole trader or a partnership is taxed personally on the profit whether or not it is drawn.\n"))+
      "- If drawings are larger than the net profit, say so plainly: the difference is being funded from capital or borrowing, and the tax is still calculated on the profit, not on what was drawn.\n"+
      "- Things worth checking if the figures show them: an owner paying themselves nothing; tax sitting in the bank that is owed; a thin or first-month cash buffer; growth assumed with no marketing behind it; costs the goals will bring that are not in the forecast; a margin that leaves no room for error; revenue depending on one customer or one location.\n"+
      "- Anything marked [SUGGESTED BY THIS APP] is a starting estimate the owner accepted from us, not a claim they are making. Where one looks demanding, say what would have to be true for it to hold and what to check. Do not call our own suggestion extraordinary, unrealistic or unsupported - we put the number in front of them.\n"+
      "- Plain English. No jargon, no headings, no preamble, no pep talk. Finish with one line naming the single most useful thing to do next. Under 320 words in total.\n"+
      AI_NO_MARKDOWN;
    try{
      var data=await aiFetch({max_tokens:900,messages:[{role:"user",content:prompt}]});
      var text=aiText(data);
      setHcText(text);
      track("health_check_run",{});
      fdRef.current._healthCheck=text;
      saveToStorage();
    }catch(e){}
    setHcLoad(false);
  }

  // Starting figures.
  //
  // Step 5 opens on an empty grid and asks for a price, a unit cost, a monthly
  // volume and twelve expense categories before anything happens. Someone who
  // has never built a forecast has no anchor for any of it, and a blank field
  // with no anchor is where the tab gets closed.
  //
  // There were already separate helpers for price, cost and expenses, but none
  // for volume - the hardest one to guess - and nothing made the three agree.
  // Suggested independently they often did not: a price and a cost implying a
  // margin no one in that trade earns, at a volume the operator could not
  // physically serve. This asks for all four at once so they hang together,
  // and shows its reasoning so the figures can be argued with.
  var sfState=useState(null);var sfData=sfState[0];var setSfData=sfState[1];
  var sfLoadState=useState(false);var sfLoad=sfLoadState[0];var setSfLoad=sfLoadState[1];

  // Step 4 lets the owner estimate extra sales units against each goal, and
  // Step 5 adds those on top of the base units rather than into them. Nothing
  // said so. The helper was asked for "units in month 1" with no statement of
  // which of the two it meant, and the owner was shown an annual total larger
  // than the figure they had typed with no explanation - the shape of a
  // double count, whether or not one had happened.
  function goalUnitsYear(){
    return Math.round(parseFloat(fdRef.current.goalSalesTotal)||0);
  }

  async function suggestStartingFigures(){
    setSfLoad(true); setSfData(null);
    var f=fdRef.current;
    var goalUnits=goalUnitsYear();
    var prompt="You are helping a small business owner make a first estimate of the four figures that drive a 12-month cashflow forecast.\n\n"+
      "Business: "+(f.bizName||"this business")+"\n"+
      "What it does: "+(f.description||f.history||"not specified")+"\n"+
      "The problem it solves / gap in the market: "+(f.problem||"not specified")+"\n"+
      "Industry: "+(f.industry||"not specified")+"\n"+
      "Location: "+(f.locations||"New Zealand")+"\n"+
      "Stage: "+(f.stage||"not specified")+"\n"+
      "Target customer: "+(f.targetCust||"not specified")+"\n"+
      "Currency symbol in use: "+(f.currencySym||"$")+"\n"+
      // This panel sits at the top of Step 5, above section 3 where the
      // registration question lives, so for a new user activeTaxRate() is
      // still 0 here and the instruction used to be dropped entirely -
      // suggestions could come back tax-inclusive. Every amount in the
      // forecast is meant to be tax-exclusive whether or not the business is
      // registered, so the rule is stated unconditionally and the label is
      // used only once we know it.
      ("Figures must EXCLUDE "+(activeTaxRate()>0?taxLabel():"any sales tax such as GST or VAT")+
       ", which the forecast handles separately.\n")+
      (goalUnits>0?("The owner has already estimated about "+goalUnits.toLocaleString()+
        " extra units a year from the goals in their plan. The forecast adds those on top of your figure, so leave them out of it.\n"):"")+
      "\nGive ONE figure for each of the four, for a business at this stage in "+bizLocation()+".\n\n"+
      "Rules:\n"+
      "- Give the BASE trading level: what this business sells without the growth initiatives in its plan. Extra units from those goals are added separately.\n"+
      "- The four must be consistent with each other. Check before answering: does this price minus this cost leave a margin that is normal for this trade, and can one operator at this stage actually deliver this many units a month?\n"+
      "- Units are whatever this business sells - cups, hours, jobs, subscriptions. Say which in the unit line.\n"+
      // A business that has not opened does not grow at a compounding rate from
      // a slow first month - it climbs to the level it can sustain and then
      // holds there. Asking for a rate gave a curve with no ceiling, biggest
      // jumps last, and a cash dip held open through the middle of the year.
      (finDetail
        ? "- Month 1 is the FIRST month of the forecast and this business is already trading, so it is a typical month.\n"+
          "- Monthly growth is a percentage, compounding. Be conservative: most small businesses do not grow 10% a month for a year. A flat forecast is an acceptable answer.\n"
        : "- This business has NOT started trading, and sales take time to build. Do NOT give a month-1 figure and a growth rate. Give the volume it reaches ONCE IT IS UP TO SPEED, and how many months it takes to get there.\n"+
          "- Be conservative about how long that takes. Most one-person businesses need six to nine months to reach a steady level, and some take the whole year.\n")+
      "- Base these on what this kind of business in this place actually charges and sells. If you are unsure of a figure, still give your best estimate and say plainly in the note that it is a rough one to check.\n"+
      "- Never invent a source, a survey or a statistic.\n\n"+
      "Reply in EXACTLY this format and nothing else, four lines:\n"+
      "PRICE: [number, digits only] | [max 14 words on what one unit is and why this price]\n"+
      "COST: [number, digits only] | [max 14 words on what it costs to deliver one]\n"+
      (finDetail
        ? "UNITS: [number, digits only] | [max 14 words on the volume in a typical month]\n"+
          "GROWTH: [number, digits only, percent a month] | [max 14 words on why]"
        : "UNITS: [number, digits only - the volume a month ONCE UP TO SPEED] | [max 14 words on that level]\n"+
          "RAMP: [whole number of months, 1 to 12, to reach that level] | [max 14 words on what has to happen first]");
    try{
      prompt+=AI_FIGURE_RULES;
      var data=await aiFetch({max_tokens:500,messages:[{role:"user",content:prompt}]},"startFigures");
      var text=(data.content||[]).map(function(x){return x.text||"";}).join("");
      var out={};
      text.split("\n").forEach(function(line){
        var m=line.match(/^\s*(PRICE|COST|UNITS|GROWTH|RAMP)\s*:\s*\$?\s*([0-9][0-9,]*\.?[0-9]*)\s*\|?\s*(.*)$/i);
        if(!m)return;
        var v=parseFloat(m[2].replace(/,/g,""));
        if(isNaN(v))return;
        out[m[1].toUpperCase()]={v:v,why:(m[3]||"").trim()};
      });
      if(!out.PRICE&&!out.COST&&!out.UNITS){
        aiNotify("The suggestion came back in a form we could not read. Please try again.");
      } else {
        setSfData(out);
      }
    }catch(e){}
    setSfLoad(false);
  }

  // Applied one field at a time, and only where the field is still empty.
  // Overwriting a figure the owner has already typed - their own price, their
  // own volume - would be the app second-guessing the one person who knows.
  function applyStartingFigures(){
    var f=fdRef.current;
    var filled=[];
    function put(key,val){
      if(String(f[key]||"").trim())return;
      f[key]=String(val);
      filled.push(key);
    }
    if(sfData.PRICE)put("avgPrice",sfData.PRICE.v);
    if(sfData.COST)put("avgCost",sfData.COST.v);
    // A business that has not started gets a build-up rather than a flat month
    // and a growth rate: the level it reaches, and the months it takes. Only
    // when the owner has nothing of their own in the sales boxes yet - the rule
    // for every other field here applies to the twelve months too.
    var rampReady=!!(sfData.RAMP&&sfData.UNITS&&!finDetail
      &&!String(f.month1Units||"").trim()&&!unitsGridTotal());
    if(rampReady){
      f.rampFull=String(Math.round(sfData.UNITS.v));
      f.rampMonths=String(Math.max(1,Math.min(12,Math.round(sfData.RAMP.v))));
      if(!String(f.rampStart||"").trim())f.rampStart="20";
      if(!String(f.rampCurve||"").trim())f.rampCurve="steady";
      if(!gridChecks["monthlyUnits"])toggleGrid("monthlyUnits");
      applyUnitRamp();
      filled.push("rampFull");filled.push("rampMonths");
      setRampVer(function(v){return v+1;});
    }else{
      if(sfData.UNITS)put("month1Units",Math.round(sfData.UNITS.v));
      if(sfData.GROWTH)put("unitGrowth",sfData.GROWTH.v);
    }
    saveToStorage();
    refreshLive();
    setFormVer(function(v){return v+1;});
    setSfData(null);
    if(filled.length)fdRef.current.startFiguresFromAI="1";
    track("starting_figures_used",{fields:filled.length});
    if(!filled.length){
      aiNotify("Those fields already have your own figures in them, so nothing was changed. Clear one first if you want to use a suggestion.");
    }
  }

  async function suggestExpenses(){
    setExpAiLoad(true);
    setExpAi(null);
    var goalByCat=goalExpByCategory();
    var goalOn=fdRef.current.goalExpApply==="1";
    var goalText=Object.keys(goalByCat).map(function(id){
      var m=expCats.filter(function(e){return e.id===id;})[0];
      return (m?m.l:id)+": "+fmt(Math.round(goalByCat[id]))+" a year";
    }).join("; ")||"none";
    var rate=activeTaxRate();
    var catList=expCats.filter(function(c){return !PEOPLE_CATS[c.id];})
      .map(function(c){return c.l;}).join(", ");
    var units=(liveRows||[]).reduce(function(s,r){return s+(r.units||0);},0);
    var rev=(liveRows||[]).reduce(function(s,r){return s+(r.revenue||0);},0);

    var prompt="Estimate the monthly running expenses for this business, category by category.\n\n"+
      "Business: "+(fdRef.current.bizName||"this business")+"\n"+
      "Industry: "+(fdRef.current.industry||"not specified")+"\n"+
      "Location(s): "+(fdRef.current.locations||"New Zealand")+"\n"+
      "What the business does: "+(fdRef.current.description||fdRef.current.history||"not specified")+"\n"+
      "The problem it solves / gap in the market: "+(fdRef.current.problem||"not specified")+"\n"+
      "Sells: "+(fdRef.current.sells||"not specified")+"\n"+
      "Stage: "+(fdRef.current.stage||"not specified")+"\n"+
      "Team as it stands: "+(fdRef.current.team||fdRef.current.execTeam||"not specified")+"\n"+
      "Planned new hires: "+(fdRef.current.execTeamNew||"none stated")+"\n"+
      "Forecast sales over 12 months: "+(rev?fmt(Math.round(rev)):"not yet entered")+
        (units?(" from "+Math.round(units).toLocaleString()+" units"):"")+"\n\n"+
      "ALREADY COUNTED - do not include these again. The Step 4 goals add the following"+
        (goalOn?"":" (currently switched off, but still do not duplicate them)")+":\n"+goalText+"\n"+
      "Suggest only the ordinary running costs the business would carry anyway, on top of those.\n\n"+
      "Categories to use, and no others: "+catList+"\n"+
      "Give a MONTHLY figure in the local currency of "+bizLocation()+" for each category that genuinely applies. Omit a category entirely rather than guessing a token amount.\n"+
      (rate>0
        ? "The business is registered for "+taxLabel()+", so give every figure EXCLUDING that tax.\n"
        : "The business is not registered for "+taxLabel()+", so give the amounts actually paid.\n")+
      "Be realistic and conservative for a small business at this stage. A sole trader working from home has very few of these.\n\n"+
      "Then, separately, suggest the people needed. For each one give a role, an annual salary in the local currency of "+bizLocation()+", and the month of the 12 they start (1 if from the beginning). Use PERMANENT for employees and CONTRACT for contractors. If none are needed, write PEOPLE: none.\n\n"+
      "Reply in EXACTLY this format and nothing else:\n"+
      "EXPENSE: [category name] | [monthly amount, digits only] | [max 12 words on what it covers]\n"+
      "(one EXPENSE line per category)\n"+
      "PEOPLE: [PERMANENT or CONTRACT] | [role] | [annual salary, digits only] | [start month 1-12] | [max 10 words why]\n"+
      "(one PEOPLE line per person, or the single line PEOPLE: none)";
    try{
      prompt+=AI_FIGURE_RULES;
      var data=await aiFetch({max_tokens:900,messages:[{role:"user",content:prompt}]});
      var text=(data.content||[]).map(function(x){return x.text||"";}).join("");
      var cats=[],people=[];
      text.split("\n").forEach(function(line){
        var em=line.match(/EXPENSE:\s*([^|]+)\|\s*\$?\s*([0-9][0-9,]*\.?[0-9]*)\s*\|?\s*(.*)$/i);
        if(em){
          var name=em[1].replace(/[^a-z &]/gi,"").trim().toLowerCase();
          var cat=expCats.filter(function(e){return e.l.toLowerCase()===name;})[0];
          if(!cat)cat=expCats.filter(function(e){return e.l.toLowerCase().indexOf(name)>=0||name.indexOf(e.l.toLowerCase())>=0;})[0];
          var amt=parseFloat(em[2].replace(/,/g,""));
          // A zero is dropped rather than stored. Writing "0" into a category
          // reveals its row and prints a "12-month total: $0" line for a cost
          // that does not exist - the model was asked to omit these, but it
          // sometimes answers 0 instead.
          if(cat&&!PEOPLE_CATS[cat.id]&&!isNaN(amt)&&amt>0){
            cats.push({id:cat.id,label:cat.l,amt:amt,why:(em[3]||"").trim()});
          }
          return;
        }
        var pm=line.match(/PEOPLE:\s*(PERMANENT|CONTRACT)\s*\|\s*([^|]+)\|\s*\$?\s*([0-9][0-9,]*\.?[0-9]*)\s*\|\s*([0-9]{1,2})\s*\|?\s*(.*)$/i);
        if(pm){
          var start=parseInt(pm[4]);
          if(isNaN(start)||start<1||start>12)start=1;
          var pamt=parseFloat(pm[3].replace(/,/g,""));
          if(!isNaN(pamt)&&pamt>0){
            people.push({
              cat:/PERMANENT/i.test(pm[1])?"xTeam":"xCon",
              name:pm[2].trim(),
              amt:pamt,
              start:start,
              why:(pm[5]||"").trim()
            });
          }
        }
      });
      if(!cats.length&&!people.length){
        setExpAi({error:"Could not work out any figures just now. Please try again."});
      } else {
        // Anything already filled in is left unticked, so a typed figure is
        // never replaced without the user deliberately choosing it.
        var pick={};
        cats.forEach(function(c){ pick["c:"+c.id]=!fdRef.current[c.id]; });
        people.forEach(function(p,i){ pick["p:"+i]=true; });
        setExpAiPick(pick);
        setExpAi({cats:cats,people:people});
      }
    }catch(e){ setExpAi({error:"Could not get suggestions just now. Please try again."}); }
    setExpAiLoad(false);
  }

  // Preview only. Rows are applied on Add, never on arrival.
  function ExpenseSuggestions(){
    if(!expAi)return null;
    if(expAi.error){
      return (
        <div style={{background:"#FDEEEB",border:"1px solid #F2CFC7",borderRadius:6,padding:"11px 13px",marginBottom:12,fontSize:13,color:"#B14A38"}}>
          {expAi.error}
        </div>
      );
    }
    var chosen=(expAi.cats||[]).filter(function(c){return expAiPick["c:"+c.id];});
    var chosenPeople=(expAi.people||[]).filter(function(p,i){return expAiPick["p:"+i];});
    var monthlyTotal=chosen.reduce(function(s,c){return s+(c.amt||0);},0)
      +chosenPeople.reduce(function(s,p){return s+(p.amt||0)/12;},0);
    function toggle(k){setExpAiPick(function(p){var n=Object.assign({},p);n[k]=!n[k];return n;});}
    var rowStyle={display:"flex",gap:9,alignItems:"flex-start",padding:"8px 0",borderTop:"1px solid #E3E8F0"};
    return (
      <div style={{background:"#EAF0F9",border:"1px solid #E3E8F0",borderLeft:"4px solid #1B4FA8",borderRadius:6,padding:"13px 15px",marginBottom:14}}>
        <div style={{fontSize:13,color:"#29384A",lineHeight:1.55,marginBottom:4}}>
          Suggested running costs. Nothing is added until you press <strong style={{color:"#01236D"}}>Add ticked items</strong>. Categories you have already filled in start unticked.
          {activeTaxRate()>0?(" Figures exclude "+taxLabel()+"."):""}
        </div>
        {(expAi.cats||[]).map(function(c){
          var filled=!!fdRef.current[c.id];
          return (
            <div key={c.id} style={rowStyle}>
              <input type="checkbox" checked={!!expAiPick["c:"+c.id]} style={{width:15,height:15,cursor:"pointer",accentColor:GREEN,flexShrink:0,marginTop:3}}
                onChange={function(){toggle("c:"+c.id);}}/>
              <div style={{flex:1,minWidth:0}}>
                <div style={{fontSize:13,color:"#29384A"}}>
                  <strong style={{color:"#01236D"}}>{c.label}</strong> &mdash; {fmt(Math.round(c.amt))} a month
                  {filled&&<span style={{color:"#B14A38",fontWeight:600}}> &middot; will replace {fmt(parseFloat(fdRef.current[c.id])||0)}</span>}
                </div>
                {!!c.why&&<div style={{fontSize:13,color:"#5A6C7E",marginTop:2,lineHeight:1.45}}>{c.why}</div>}
              </div>
            </div>
          );
        })}
        {(expAi.people||[]).map(function(p,i){
          return (
            <div key={"p"+i} style={rowStyle}>
              <input type="checkbox" checked={!!expAiPick["p:"+i]} style={{width:15,height:15,cursor:"pointer",accentColor:GREEN,flexShrink:0,marginTop:3}}
                onChange={function(){toggle("p:"+i);}}/>
              <div style={{flex:1,minWidth:0}}>
                <div style={{fontSize:13,color:"#29384A"}}>
                  <strong style={{color:"#01236D"}}>{p.cat==="xTeam"?"Team":"Contractors"}</strong> &mdash; {p.name}, {fmt(Math.round(p.amt))} a year
                  {p.start>1?<span> from {monthNameFor(p.start)}</span>:<span> from the start</span>}
                </div>
                <div style={{fontSize:13,color:"#5A6C7E",marginTop:2,lineHeight:1.45}}>
                  {p.why?p.why+" \u00b7 ":""}Added as a person, so the cost is spread across the months they are actually paid.
                </div>
              </div>
            </div>
          );
        })}
        <div style={{borderTop:"1px solid #E3E8F0",marginTop:6,paddingTop:10}}>
          <div style={{fontSize:13,color:"#29384A",marginBottom:9}}>
            Ticked items add about <strong style={{color:"#01236D"}}>{fmt(Math.round(monthlyTotal))}</strong> a month.
          </div>
          <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
            <button style={Object.assign({},suggestBtn,{background:"#01236D"})} disabled={!chosen.length&&!chosenPeople.length}
              onClick={applyExpenseSuggestions}>Add ticked items</button>
            <button style={{fontFamily:"inherit",fontSize:13,fontWeight:600,color:"#5A6C7E",background:"none",border:"1px solid #E3E8F0",borderRadius:6,padding:"5px 12px",cursor:"pointer"}}
              onClick={function(){setExpAi(null);}}>Discard</button>
          </div>
          <div style={{fontSize:11,color:"#5A6C7E",fontStyle:"italic",marginTop:8,lineHeight:1.5}}>
            Estimates only. Check them against real quotes and your own costs before relying on them.
          </div>
        </div>
      </div>
    );
  }

  function applyExpenseSuggestions(){
    if(!expAi||expAi.error)return;
    (expAi.cats||[]).forEach(function(c){
      if(!expAiPick["c:"+c.id])return;
      if(!(c.amt>0))return;
      fdRef.current[c.id]=String(Math.round(c.amt));
      // Any monthly grid for this category is stale now, so close it and fall
      // back to the flat figure rather than leaving the two disagreeing.
      fdRef.current[c.id+"_monthly"]="";
      setGridChecks(function(p){var n=Object.assign({},p);n[c.id]=false;return n;});
      revealExp(c.id);
    });
    // People are appended to the existing helper rows rather than replacing
    // them, so anyone already listed is kept.
    var byCat={};
    (expAi.people||[]).forEach(function(p,i){
      if(!expAiPick["p:"+i])return;
      if(!byCat[p.cat])byCat[p.cat]=[];
      byCat[p.cat].push(p);
    });
    Object.keys(byCat).forEach(function(cat){
      var rows=teamRows(cat).filter(function(r){return r.name||r.amt;});
      byCat[cat].forEach(function(p){
        rows.push({name:p.name,amt:String(Math.round(p.amt)),start:p.start>1?String(p.start):""});
      });
      writeTeamRows(cat,rows,true);
      // Push the pro-rated monthly cost into the category, as "Use this figure"
      // does, so the forecast reflects the new people immediately.
      var mc=teamMonthlyCosts(cat);
      if(teamCostsVary(cat)){
        fdRef.current[cat]=mc.map(function(v,i){return "M"+(i+1)+":"+Math.round(v);}).join(",");
        fdRef.current[cat+"_monthly"]="1";
        setGridChecks(function(p){var n=Object.assign({},p);n[cat]=true;return n;});
      } else {
        fdRef.current[cat]=String(Math.round(mc[0]));
        fdRef.current[cat+"_monthly"]="";
        setGridChecks(function(p){var n=Object.assign({},p);n[cat]=false;return n;});
      }
      revealExp(cat);
    });
    saveToStorage();refreshLive();
    setExpAi(null);
    setAvgSalesVer(function(v){return v+1;});
  }

  function PeopleCostHelper(cat){
    var meta=PEOPLE_CATS[cat];
    var open=!!peopleOpen[cat];
    var rows=teamRows(cat);
    var annual=teamAnnualTotal(cat);
    var monthly=annual/12;
    function setRows(rs,remount){ writeTeamRows(cat,rs,remount); }
    return (
      <div style={{marginTop:6,marginBottom:4}}>
        <button style={open?Object.assign({},suggestBtn,{background:"#01236D"}):suggestBtn}
          onClick={function(){setPeopleOpen(function(p){var n=Object.assign({},p);n[cat]=!p[cat];return n;});}}>
          {open?"Close":"Help me work this out"}
        </button>
        {open&&(
          <div style={{marginTop:8,background:"#EAF0F9",border:"1px solid #E3E8F0",borderRadius:6,padding:"12px 14px"}}>
            <div style={{fontSize:13,color:"#29384A",marginBottom:10,lineHeight:1.55}}>{meta.instr}</div>
            {rows.map(function(row,ri){return (
              <div key={ri} style={{display:"flex",gap:8,marginBottom:6,flexWrap:"wrap"}}>
                <input style={Object.assign({},inp,{flex:"1 1 150px",minWidth:0,fontSize:13})} placeholder="Name or role" defaultValue={row.name}
                  onChange={function(e){var rs=teamRows(cat);rs[ri]={name:e.target.value,amt:rs[ri].amt,start:rs[ri].start};setRows(rs);}}/>
                <input style={Object.assign({},inp,{flex:"0 0 120px",textAlign:"right",fontSize:13})} placeholder="Annual $" defaultValue={row.amt}
                  onChange={function(e){var rs=teamRows(cat);rs[ri]={name:rs[ri].name,amt:e.target.value.replace(/[^0-9.-]/g,""),start:rs[ri].start};setRows(rs);}}/>
                <select style={Object.assign({},sel,{flex:"0 0 152px",fontSize:13,padding:"14px 14px"})} value={row.start||""}
                  onChange={function(e){var rs=teamRows(cat);rs[ri]={name:rs[ri].name,amt:rs[ri].amt,start:e.target.value};setRows(rs,true);}}>
                  <option value="">Starts {monthNameFor(1)}</option>
                  {Array.from({length:11},function(_,k){var m=k+2;return <option key={m} value={String(m)}>Starts {monthNameFor(m)}</option>;})}
                </select>
                <button title="Remove" style={{fontFamily:"inherit",fontSize:15,lineHeight:1,color:"#5A6C7E",background:"none",border:"1px solid #E3E8F0",borderRadius:6,padding:"0 11px",cursor:"pointer"}}
                  onClick={function(){var rs=teamRows(cat);rs.splice(ri,1);if(!rs.length)rs=[{name:"",amt:"",start:""}];setRows(rs,true);}}>&times;</button>
              </div>
            );})}
            <button style={{fontFamily:"inherit",fontSize:13,fontWeight:600,color:"#01236D",background:"none",border:"1px dashed #D0B16F",borderRadius:6,padding:"7px 12px",cursor:"pointer",marginTop:2}}
              onClick={function(){var rs=teamRows(cat);rs.push({name:"",amt:"",start:""});setRows(rs,true);}}>+ Add a {meta.word}</button>

            {(function(){
              var hires=goalTeamHires(cat);
              if(!hires.length)return null;
              var on=fdRef.current.goalExpApply==="1";
              var tot=hires.reduce(function(s,h){return s+goalExpRowCost(h.row);},0);
              return (
                <div style={{marginTop:12,borderTop:"1px solid #E3E8F0",paddingTop:10}}>
                  <div style={{fontSize:13,color:"#29384A",marginBottom:6,lineHeight:1.5}}>
                    Already coming from your Step 4 goals{on?"":" (not currently switched on)"} &mdash; do not list these again above:
                  </div>
                  {hires.map(function(h,hi){return (
                    <div key={hi} style={{display:"flex",justifyContent:"space-between",fontSize:13,color:"#5A6C7E",padding:"3px 0"}}>
                      <span>Goal {h.goal+1}{h.row.start&&parseInt(h.row.start)>1?" (from "+monthNameFor(parseInt(h.row.start))+")":""}</span>
                      <span style={{fontWeight:600,color:on?"#01236D":"#5A6C7E"}}>{fmt(goalExpRowCost(h.row))}</span>
                    </div>
                  );})}
                  {on&&(
                    <div style={{fontSize:13,color:"#29384A",marginTop:8,paddingTop:8,borderTop:"1px dashed #E3E8F0"}}>
                      Combined cost over 12 months <strong style={{color:"#01236D"}}>{fmt(annual+tot)}</strong>
                    </div>
                  )}
                </div>
              );
            })()}

            {annual>0&&(
              <div style={{marginTop:12,fontSize:13,color:"#29384A",lineHeight:1.7,borderTop:"1px solid #E3E8F0",paddingTop:10}}>
                Total over 12 months <strong>{fmt(annual)}</strong><br/>
                {teamCostsVary(cat)
                  ? <span>Because start months differ, the cost changes through the year: from <strong style={{color:"#01236D"}}>{fmt(Math.round(Math.min.apply(null,teamMonthlyCosts(cat))))}</strong> to <strong style={{color:"#01236D",fontSize:15}}>{fmt(Math.round(Math.max.apply(null,teamMonthlyCosts(cat))))}</strong> a month. We will fill in all twelve months for you.</span>
                  : <span>{fmt(annual)} &divide; 12 = <strong style={{color:"#01236D",fontSize:15}}>{fmt(Math.round(monthly))}</strong> a month</span>}
                <div style={{marginTop:10}}>
                  <button style={Object.assign({},suggestBtn,{background:"#01236D"})}
                    onClick={function(){
                      var mc=teamMonthlyCosts(cat);
                      if(teamCostsVary(cat)){
                        fdRef.current[cat]=mc.map(function(v,i){return "M"+(i+1)+":"+Math.round(v);}).join(",");
                        fdRef.current[cat+"_monthly"]="1";
                        setGridChecks(function(p){var n=Object.assign({},p);n[cat]=true;return n;});
                      } else {
                        fdRef.current[cat]=String(Math.round(mc[0]));
                        fdRef.current[cat+"_monthly"]="";
                        setGridChecks(function(p){var n=Object.assign({},p);n[cat]=false;return n;});
                      }
                      revealExp(cat);
                      saveToStorage();refreshLive();
                      setPeopleOpen(function(p){var n=Object.assign({},p);n[cat]=false;return n;});
                      setAvgSalesVer(function(v){return v+1;});
                    }}>Use this figure</button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    );
  }

  // Cost of sales only - what it takes to deliver one unit. Overheads belong in
  // the expense categories, and counting them here would double up.
  // The calculator divides a total the user already knows. This is for the
  // other case - they have no idea what to charge and want a starting point.
  //
  // Lost in an earlier rewrite of the price panel: the button survived but the
  // function did not, so pressing Suggest with AI on the sale price threw.
  async function suggestAvgPrice(){
    setApAiLoad(true);
    setApAi(null);
    var rate=activeTaxRate();
    var prompt="Suggest a realistic average sale price per unit for this business.\n\n"+
      "Business: "+(fdRef.current.bizName||"this business")+"\n"+
      "Industry: "+(fdRef.current.industry||"not specified")+"\n"+
      "Location(s): "+bizLocation()+"\n"+
      "What the business does: "+(fdRef.current.description||fdRef.current.history||"not specified")+"\n"+
      "The problem it solves / gap in the market: "+(fdRef.current.problem||"not specified")+"\n"+
      "Sells: "+(fdRef.current.sells||"not specified")+"\n"+
      "Target customer: "+(fdRef.current.targetCust||"not specified")+"\n"+
      "Position statement: "+(fdRef.current.position||"not specified")+"\n"+
      "Competitors: "+(fdRef.current.competitors||"not specified")+"\n"+
      "Stage: "+(fdRef.current.stage||"not specified")+"\n"+
      "Average cost per unit, if entered: "+(fdRef.current.avgCost||"not entered")+"\n\n"+
      "A \"unit\" is one sale - for a service business that may be an hour, a job or a monthly subscription.\n"+
      // Where prices are advertised tax-inclusive, asking for a tax-exclusive
      // figure fights the model's instinct and it returns the shelf price
      // anyway. Better to ask for the advertised price and take the tax off in
      // code. Where prices are advertised tax-exclusive, as in the US, the
      // advertised price is already the figure the forecast needs.
      (rate>0&&!salesTaxMode()
        ? "Give the everyday market price INCLUDING "+taxLabel()+", exactly as a customer would see it advertised in "+bizLocation()+". Do not deduct the tax yourself.\n"
        : rate>0
          ? "Give the advertised price, which excludes "+taxLabel()+" as is normal where sales tax is added at the till.\n"
          : "Give the price the business would actually charge. This business is not registered for "+taxLabel()+".\n")+
      "If a unit cost is given above, the price must sit comfortably above it or the business cannot trade.\n\n"+
      "Reply in EXACTLY this format and nothing else:\n"+
      "PRICE: [number only, no currency sign, no commas]\n"+
      "UNIT: [what one unit is, 2-5 words]\n"+
      "WHY: [one or two short sentences on how you arrived at it, and what it assumes]";
    try{
      prompt+=AI_FIGURE_RULES;
      var data=await aiFetch({max_tokens:300,messages:[{role:"user",content:prompt}]});
      var text=(data.content||[]).map(function(x){return x.text||"";}).join("");
      var pm=text.match(/PRICE:\s*[^\d-]*([0-9][0-9,]*\.?[0-9]*)/i);
      var um=text.match(/UNIT:\s*(.+)/i);
      var wm=text.match(/WHY:\s*([\s\S]+)/i);
      if(pm){
        var gross=parseFloat(pm[1].replace(/,/g,""));
        setApAi({
          gross:gross,
          // Only convert where the quoted price includes the tax.
          price:salesTaxMode()?gross:exclOfTax(gross),
          rate:salesTaxMode()?0:activeTaxRate(),
          unit:um?um[1].trim():"",
          why:wm?wm[1].trim():""
        });
      } else {
        setApAi({error:"Could not work out a figure just now. Please try again."});
      }
    }catch(e){ setApAi({error:"Could not get a suggestion just now. Please try again."}); }
    setApAiLoad(false);
  }

  // The calendar month the forecast starts in, 1-12, or 0 while no start date
  // has been chosen. A seasonal shape is meaningless without it, so everything
  // below falls back to leaving the shape where it was given.
  function cfMonthNum(){
    var pr=String((fdRef.current&&fdRef.current.cfStartDate)||"").split("-");
    var m=parseInt(pr[1],10);
    return (m>=1&&m<=12)?m:0;
  }
  var SEAS_SHORT=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  var SEAS_LONG=["January","February","March","April","May","June","July","August",
                 "September","October","November","December"];
  // Short labels for the forecast's own twelve months, in order.
  function seasLabels(){
    var m1=cfMonthNum();
    return Array.from({length:12},function(_,k){
      return m1?SEAS_SHORT[(m1-1+k)%12]:("M"+(k+1));
    });
  }
  // The twelve sales boxes as numbers, and what they come to.
  function unitsGrid(){
    var f=fdRef.current;
    return Array.from({length:12},function(_,n){
      return parseFloat(cleanNum(f["monthlyUnits"+"M"+(n+1)]||""))||0;
    });
  }
  function unitsGridTotal(){
    var cur=unitsGrid();
    var tot=cur.reduce(function(a,v){return a+v;},0);
    // One figure in month 1 and nothing after it is the usual starting point.
    // Read that as an average month rather than as the whole year, which is
    // what "Copy to all months" would have made of it.
    return (cur[0]&&tot===cur[0])?cur[0]*12:tot;
  }
  // Redistribute the year on a shape, keeping the annual total. byPosition
  // means the weights are already in the forecast's own month order, which is
  // true of the AI's answer and of "Quiet start".
  //
  // The twelve months may already carry a build-up or a growth trend, so the
  // shape currently baked in is divided out first and the new one multiplies
  // what is underneath. A startup cafe has both a ramp and a summer, and a
  // shape that simply replaced the year could only ever express one of them.
  // Dividing out also makes this idempotent: without it, picking a shape twice
  // compounded into a wilder and wilder year.
  function applyUnitShape(weights,byPosition){
    if(!weights)return;
    var f=fdRef.current;
    var cur=unitsGrid();
    var sumCur=cur.reduce(function(a,v){return a+v;},0);
    var total=unitsGridTotal();
    if(!total)return;
    var base;
    if(cur[0]&&sumCur===cur[0]){
      // One figure in month 1 and nothing after it: read it as an average
      // month, which is what unitsGridTotal has already assumed.
      base=Array(12).fill(1);
    }else{
      var allSame=!cur.some(function(v,n){return n>0&&v!==cur[0];});
      var old=String(f.seasApplied||"").split(",").map(function(x){return parseFloat(x);});
      var usable=old.length===12&&old.every(function(v){return isFinite(v)&&v>=0;});
      // A flat year carries no shape whatever the stored note says - "Copy to
      // all months" wipes the pattern without knowing about it - so the stored
      // shape is ignored rather than divided out of a year that no longer has it.
      base=(allSame||!usable)
        ? cur.slice()
        : cur.map(function(v,i){return old[i]>0.01?v/old[i]:v;});
    }
    var w=shapeForForecast(weights,byPosition,cfMonthNum());
    var prod=base.map(function(b,i){return (b>0?b:0)*(w[i]>0?w[i]:0);});
    if(!prod.reduce(function(a,v){return a+v;},0))prod=w.slice();
    var out=spreadOnShape(total,prod);
    for(var m=0;m<12;m++)f["monthlyUnitsM"+(m+1)]=String(out[m]);
    f.monthlyUnits=out.map(function(v,n){return "M"+(n+1)+":"+v;}).join(",");
    // Remember the shape now baked in so the next one can be layered cleanly.
    // A shape whose months are all equal carries nothing, so it is recorded as
    // none - which is what makes "Flat" a reset back to the bare trend.
    var isFlat=!w.some(function(v){return Math.abs(v-w[0])>1e-9;});
    f.seasApplied=isFlat?"":w.map(function(v){return Math.round(v*1000)/1000;}).join(",");
    saveToStorage();refreshLive();
    setAvgSalesVer(function(v){return v+1;});
  }

  // Build the twelve months as a climb to the level the owner expects, then
  // flat. This replaces the year outright rather than redistributing it,
  // because it is setting the size of the business, not its shape.
  function applyUnitRamp(){
    var f=fdRef.current;
    var full=parseFloat(cleanNum(String(f.rampFull||"")))||0;
    if(!full)return;
    var out=rampSeries(full,parseInt(f.rampMonths||"6",10)||6,
      (function(v){return isFinite(v)?v:20;})(parseFloat(f.rampStart||"20")),
      String(f.rampCurve||"steady"));
    for(var m=0;m<12;m++)f["monthlyUnitsM"+(m+1)]=String(out[m]);
    f.monthlyUnits=out.map(function(v,n){return "M"+(n+1)+":"+v;}).join(",");
    f.seasApplied="";   // the year was just rebuilt, so no shape is in it
    saveToStorage();refreshLive();
    setAvgSalesVer(function(v){return v+1;});
    track("sales_shape",{shape_kind:"ramp_"+String(f.rampCurve||"steady")});
  }
  // The month full sales are reached, named, for the helper's own caption and
  // for the written plan. Empty while there is nothing to name.
  function rampReachedLabel(){
    var f=fdRef.current;
    var m=Math.max(1,Math.min(12,parseInt(f.rampMonths||"6",10)||6));
    var m1=cfMonthNum();
    if(!m1)return "month "+m;
    return SEAS_LONG[(m1-1+(m-1))%12];
  }

  // Seasonality is the one thing a flat forecast gets most wrong for a tourism
  // or hospitality business, and the hardest to guess at from the inside. The
  // model is asked for multiples of an average month rather than for figures,
  // so the answer shapes whatever volume the owner has already decided on and
  // never quietly changes the size of their business.
  async function suggestSeasonality(){
    setSeasAiLoad(true);
    setSeasAi(null);
    var f=fdRef.current;
    var m1=cfMonthNum();
    var order=Array.from({length:12},function(_,k){return SEAS_LONG[((m1||1)-1+k)%12];});
    var prompt="Give the seasonal pattern of sales for this business across a year.\n\n"+
      "Business: "+(f.bizName||"this business")+"\n"+
      "Industry: "+(f.industry||"not specified")+"\n"+
      "Location(s): "+bizLocation()+"\n"+
      "What the business does: "+(f.description||f.history||"not specified")+"\n"+
      "Sells: "+(f.sells||"not specified")+"\n"+
      "Target customer: "+(f.targetCust||"not specified")+"\n"+
      "Unit of sale: "+unitMany()+"\n\n"+
      "Give twelve numbers, one for each month, each a MULTIPLE of an average month: "+
      "1.0 is an average month, 1.5 is half again as busy, 0.6 is well down. "+
      "The twelve should average about 1.0 - this is the shape of the year, not the size of the business.\n"+
      (m1?("The forecast runs "+order[0]+" to "+order[11]+", so give the months in THAT order, starting with "+order[0]+".\n")
         :"Give the months in calendar order, starting with January.\n")+
      "Think about the seasons where this business actually trades: in "+bizLocation()+
      (/new zealand|nz|australia|aotearoa/i.test(bizLocation())?", summer is December to February and winter is June to August.\n":".\n")+
      "If this business genuinely has no seasonality, say so by giving twelve 1.0s.\n\n"+
      "Reply in EXACTLY this format and nothing else:\n"+
      "PATTERN: [12 numbers separated by commas]\n"+
      "WHY: [one or two short sentences on what drives the pattern]";
    try{
      prompt+=AI_FIGURE_RULES;
      var data=await aiFetch({max_tokens:300,messages:[{role:"user",content:prompt}]});
      var text=(data.content||[]).map(function(x){return x.text||"";}).join("");
      var pm=text.match(/PATTERN:\s*\[?([^\n\]]+)/i);
      var wm=text.match(/WHY:\s*([\s\S]+)/i);
      var nums=pm?pm[1].split(/[,;]/).map(function(x){
        return parseFloat(String(x).replace(/[^0-9.\-]/g,""));
      }).filter(function(v){return isFinite(v)&&v>=0;}):[];
      // Twelve usable numbers or nothing: a partial pattern would silently
      // reshape the months it did cover and leave the rest flat.
      if(nums.length===12){
        var w=nums.map(function(v){return Math.min(5,Math.max(0,v));});
        if(w.reduce(function(a,v){return a+v;},0)>0){
          setSeasAi({w:w,labels:seasLabels(),
            why:wm?wm[1].trim().replace(/\s+/g," ").slice(0,320):""});
        }else{
          setSeasAi({error:"The AI did not return a usable pattern. Try again, or set the months yourself."});
        }
      }else{
        setSeasAi({error:"The AI did not return a usable pattern. Try again, or set the months yourself."});
      }
    }catch(e){
      if(String(e&&e.message)!=="ai locked"){
        setSeasAi({error:"Could not get a suggestion just now. Try again in a moment."});
      }
    }
    setSeasAiLoad(false);
  }

  // What it takes to open the doors. The forecast already knows the worst of
  // the cash dip, so the AI is given that rather than being asked to guess at
  // it: the figure that matters is the setting-up cost PLUS enough to live
  // through the months before the business pays for itself.
  async function suggestStartCapital(){
    setNcAiLoad(true);
    setNcAi(null);
    var f=fdRef.current;
    var rows=liveRows||[];
    var capNow=Math.round(needOneOff(f.needCapital));
    var dip=0, dipMonth="";
    rows.forEach(function(r){
      // Take the funding back out, so the dip is what happens without it.
      var bal=Math.round((r.closingBalance||0)-capNow);
      if(bal<dip){ dip=bal; dipMonth=r.month; }
    });
    var expM=rows.length?Math.round(rows.reduce(function(a,r){return a+(r.totalExpenses||0);},0)/rows.length):0;
    var trading=!!finDetail;
    var prompt="Suggest how much money this business needs to start or grow - the funding it has to find before it stands on its own.\n\n"+
      "Business: "+(f.bizName||"this business")+"\n"+
      "Industry: "+(f.industry||"not specified")+"\n"+
      "Location(s): "+(f.locations||"New Zealand")+"\n"+
      "What the business does: "+(f.description||f.history||"not specified")+"\n"+
      "Stage: "+(f.stage||"not specified")+"\n"+
      "Sells: "+(f.sells||"not specified")+"\n"+
      "Target customer: "+(f.targetCust||"not specified")+"\n"+
      (trading?"This business is ALREADY TRADING, so this is money to grow, not to set up from nothing.\n":
               "This business is NOT trading yet, so this is money to set it up from nothing.\n")+
      "Cash already in the bank: "+fmt(Math.round(needOneOff(f.openingBalance)))+"\n"+
      (needOneOff(f.openAssets)?"Equipment and vehicles already owned: "+fmt(Math.round(needOneOff(f.openAssets)))+"\n":"")+
      (needOneOff(f.openStock)?"Stock already held: "+fmt(Math.round(needOneOff(f.openStock)))+"\n":"")+
      (expM?"Running costs already entered in the forecast: about "+fmt(expM)+" a month.\n":"")+
      (dip<0?"The forecast says that WITHOUT any funding the bank goes to its lowest point of "+fmt(dip)+" in "+dipMonth+
             ". Whatever is needed to set up, the answer must also cover that hole.\n"
            :"The forecast says the bank stays positive across the year without any funding, so the answer is about setting up rather than covering losses.\n")+
      "\nCount setting up: equipment, fit-out, vehicles, opening stock, bonds and deposits, registrations, insurance, a website, early marketing.\n"+
      "Then add enough working capital to cover the months before the business pays for itself - the hole above, if there is one.\n"+
      "Do not count money already in the bank, or equipment and stock already owned. Do not count the owner's wages beyond what is needed to live while it starts.\n"+
      "Use amounts realistic for "+bizLocation()+" and this industry. One round figure, not a range.\n\n"+
      ((f.sells||"")==="services"
        ? "This business sells services, so do NOT suggest any stock - use asset or other.\n" : "")+
      "\nTag every item so the figures can be put in the right field:\n"+
      "  asset = equipment, vehicles, machinery, fit-out, computers\n"+
      "  stock = goods bought in to sell again\n"+
      "  other = bonds, registrations, insurance, a website, marketing, working capital\n\n"+
      "Reply in EXACTLY this format and nothing else:\n"+
      "AMOUNT: [number only, no currency sign, no commas]\n"+
      "ITEMS: [3 to 6 items, each as name - amount - tag, separated by semicolons]\n"+
      "WHY: [one or two short sentences on what it assumes]";
    try{
      prompt+=AI_FIGURE_RULES;
      var data=await aiFetch({max_tokens:420,messages:[{role:"user",content:prompt}]});
      var text=(data.content||[]).map(function(x){return x.text||"";}).join("");
      var am=text.match(/AMOUNT:\s*\$?\s*([0-9][0-9,]*\.?[0-9]*)/i);
      var im=text.match(/ITEMS:\s*(.+)/i);
      var wm=text.match(/WHY:\s*([\s\S]+)/i);
      if(am){
        setNcAi({
          amount:Math.round(parseFloat(am[1].replace(/,/g,""))),
          items:im?im[1].split(";").map(function(x){
            var t=x.trim(); if(!t)return null;
            // lazy name but an anchored tail, so "fit-out - 12000 - asset" still splits right
            var mm=t.match(/^(.*?)\s*[-\u2013\u2014]\s*\$?\s*([0-9][0-9,]*(?:\.[0-9]+)?)\s*(?:[-\u2013\u2014]\s*(asset|stock|other))?\s*$/i);
            if(!mm)return {label:t,amount:0,cat:"other"};
            return {label:mm[1].trim(),
                    amount:Math.round(parseFloat(mm[2].replace(/,/g,""))||0),
                    cat:(mm[3]||"other").toLowerCase()};
          }).filter(Boolean):[],
          why:wm?wm[1].trim():""
        });
      } else {
        setNcAi({error:"Could not work out a figure just now. Please try again."});
      }
    }catch(e){
      if(!/ai locked/.test(e&&e.message||""))setNcAi({error:"Could not get a suggestion just now. Please try again."});
    }
    setNcAiLoad(false);
  }

  async function suggestAvgCost(){
    setAcAiLoad(true);
    setAcAi(null);
    var prompt="Suggest a realistic average cost per unit for this business - the direct cost of delivering one sale.\n\n"+
      "Business: "+(fdRef.current.bizName||"this business")+"\n"+
      "Industry: "+(fdRef.current.industry||"not specified")+"\n"+
      "Location(s): "+(fdRef.current.locations||"New Zealand")+"\n"+
      "What the business does: "+(fdRef.current.description||fdRef.current.history||"not specified")+"\n"+
      "The problem it solves / gap in the market: "+(fdRef.current.problem||"not specified")+"\n"+
      "Sells: "+(fdRef.current.sells||"not specified")+"\n"+
      "Target customer: "+(fdRef.current.targetCust||"not specified")+"\n"+
      "Stage: "+(fdRef.current.stage||"not specified")+"\n"+
      "Average sale price per unit, if entered: "+(fdRef.current.avgPrice||"not entered")+"\n\n"+
      "A \"unit\" is one sale - for a service business that may be an hour, a job or a monthly subscription.\n"+
      "Count ONLY direct cost of sales: materials, stock bought in, packaging, freight, subcontracted labour for that job, payment fees.\n"+
      "Do NOT include rent, salaries of permanent staff, insurance, marketing, accounting or any other overhead - those are entered separately as expenses, and counting them here would double up.\n"+
      "Many service businesses have little or no direct unit cost. If that is the case here, say 0 rather than inventing one.\n"+
      (activeTaxRate()>0
        ? "Give the price INCLUDING "+taxLabel()+", as a supplier would quote it in "+bizLocation()+". Do not deduct the tax yourself.\n"
        : "Give the amount actually paid. This business is not registered for "+taxLabel()+".\n")+
      "If a sale price is given above, the cost must sit below it.\n\n"+
      "Reply in EXACTLY this format and nothing else:\n"+
      "COST: [number only, no dollar sign, no commas]\n"+
      "UNIT: [what one unit is, 2-5 words]\n"+
      "WHY: [one or two short sentences on what the figure covers and what it assumes]";
    try{
      prompt+=AI_FIGURE_RULES;
      var data=await aiFetch({max_tokens:300,messages:[{role:"user",content:prompt}]});
      var text=(data.content||[]).map(function(x){return x.text||"";}).join("");
      var cm=text.match(/COST:\s*\$?\s*([0-9][0-9,]*\.?[0-9]*)/i);
      var um=text.match(/UNIT:\s*(.+)/i);
      var wm=text.match(/WHY:\s*([\s\S]+)/i);
      if(cm){
        var grossC=parseFloat(cm[1].replace(/,/g,""));
        setAcAi({
          gross:grossC,
          cost:exclOfTax(grossC),
          rate:activeTaxRate(),
          unit:um?um[1].trim():"",
          why:wm?wm[1].trim():""
        });
      } else {
        setAcAi({error:"Could not work out a figure just now. Please try again."});
      }
    }catch(e){ setAcAi({error:"Could not get a suggestion just now. Please try again."}); }
    setAcAiLoad(false);
  }

  // Weighted average across a product mix: total money divided by total units,
  // NOT the average of the per-unit prices. Averaging the prices would weight a
  // product selling 400 units the same as one selling 6,000.
  function mixTotals(rows){
    var qty=0,money=0,used=0;
    (rows||[]).forEach(function(r){
      var q=parseFloat(String(r.qty).replace(/[^0-9.]/g,""));
      var a=parseFloat(String(r.amt).replace(/[^0-9.]/g,""));
      if(isNaN(q)||q<=0||isNaN(a))return;
      qty+=q;money+=q*a;used++;
    });
    return {qty:qty,money:money,rows:used,avg:qty>0?money/qty:null};
  }
  function MixTable(props){
    var rows=props.rows,setRows=props.setRows,label=props.label;
    var t=mixTotals(rows);
    function upd(i,k,v){var a=rows.slice();a[i]=Object.assign({},a[i]);a[i][k]=v;setRows(a);}
    return (
      <div style={{marginTop:8,background:"#fff",border:"1px solid #E3E8F0",borderRadius:6,padding:"11px 13px"}}>
        <div style={{fontSize:13,color:"#29384A",marginBottom:9,lineHeight:1.55}}>
          List what you sell and we will work out one blended figure. {label}
        </div>
        <div style={{display:"flex",gap:6,marginBottom:4,fontSize:11,color:"#5A6C7E",fontWeight:600}}>
          <span style={{flex:"1 1 130px",minWidth:0}}>Product or service</span>
          <span style={{flex:"0 0 86px",textAlign:"right"}}>Units</span>
          <span style={{flex:"0 0 96px",textAlign:"right"}}>{props.amtLabel}</span>
          <span style={{flex:"0 0 34px"}}></span>
        </div>
        {rows.map(function(r,i){return (
          <div key={i} style={{display:"flex",gap:6,marginBottom:6,flexWrap:"wrap"}}>
            <input style={Object.assign({},inp,{flex:"1 1 130px",minWidth:0,fontSize:13})} placeholder={props.ph||"e.g. Coffee"} value={r.name}
              onChange={function(e){upd(i,"name",e.target.value);}}/>
            <input style={Object.assign({},inp,{flex:"0 0 86px",textAlign:"right",fontSize:13})} placeholder="0" value={r.qty}
              onChange={function(e){upd(i,"qty",e.target.value.replace(/[^0-9.]/g,""));}}/>
            <input style={Object.assign({},inp,{flex:"0 0 96px",textAlign:"right",fontSize:13})} placeholder="0" value={r.amt}
              onChange={function(e){upd(i,"amt",e.target.value.replace(/[^0-9.]/g,""));}}/>
            <button title="Remove" style={{fontFamily:"inherit",fontSize:15,lineHeight:1,color:"#5A6C7E",background:"none",border:"1px solid #E3E8F0",borderRadius:6,padding:"0 10px",cursor:"pointer",flex:"0 0 34px"}}
              onClick={function(){var a=rows.slice();a.splice(i,1);if(!a.length)a=[{name:"",qty:"",amt:""}];setRows(a);}}>&times;</button>
          </div>
        );})}
        <button style={{fontFamily:"inherit",fontSize:13,fontWeight:600,color:"#01236D",background:"none",border:"1px dashed #D0B16F",borderRadius:6,padding:"6px 12px",cursor:"pointer"}}
          onClick={function(){setRows(rows.concat([{name:"",qty:"",amt:""}]));}}>+ Add another</button>
        {t.avg!==null&&t.rows>0&&(
          <div style={{marginTop:10,paddingTop:10,borderTop:"1px solid #E3E8F0",fontSize:13,color:"#29384A",lineHeight:1.7}}>
            {fmt(Math.round(t.money))} across {Math.round(t.qty).toLocaleString()} units = <strong style={{color:"#01236D",fontSize:16}}>{fmt2(Math.round(t.avg*100)/100)}</strong> on average
            <div style={{marginTop:8}}>
              <button style={Object.assign({},suggestBtn,{background:"#01236D"})} onClick={function(){props.onUse(t);}}>Use this blend</button>
            </div>
          </div>
        )}
      </div>
    );
  }

  function AvgCostHelper(){
    var fcUnits=(liveRows||[]).reduce(function(s,r){return s+(r.units||0);},0);
    var typedUnits=parseFloat(String(acUnits).replace(/[^0-9.]/g,""));
    var usingTyped=!isNaN(typedUnits)&&typedUnits>0;
    var units=usingTyped?typedUnits:fcUnits;
    var total=parseFloat(String(acTotal).replace(/[^0-9.-]/g,""));
    var acNet=(!isNaN(total)&&total>0)?(acIncl?exclOfTax(total):total):null;
    var cost=(units>0&&acNet!==null)?acNet/units:null;
    return (
      <div style={{marginBottom:8}}>
        <div style={{display:"flex",gap:8,flexWrap:"wrap",alignItems:"center"}}>
          <button style={acOpen?Object.assign({},suggestBtn,{background:"#01236D"}):suggestBtn}
            onClick={function(){setAcOpen(!acOpen);}}>
            {acOpen?"Close":"Help me work this out"}
          </button>
          <button style={acAiLoad?suggestBtnBusy:suggestBtn} disabled={acAiLoad}
            onClick={function(){suggestAvgCost();}}>
            {acAiLoad?busyLabel("Working on it\u2026"):"Suggest with AI"}
          </button>
        </div>
        {!!acAi&&(
          <div style={{marginTop:8,background:"#EAF0F9",border:"1px solid #E3E8F0",borderRadius:6,padding:"12px 14px"}}>
            {acAi.error
              ?<div style={{fontSize:13,color:"#B14A38",lineHeight:1.55}}>{acAi.error}</div>
              :(<div>
                  <div style={{fontSize:13,color:"#29384A",lineHeight:1.6}}>
                    Suggested average cost <strong style={{color:"#01236D",fontSize:15}}>{fmt2(Math.round(acAi.cost*100)/100)}</strong>
                    {acAi.unit?<span> per {acAi.unit.replace(/\.$/,"")}</span>:null}
                  </div>
                  {acAi.rate>0&&(
                    <div style={{fontSize:13,color:"#5A6C7E",marginTop:4,lineHeight:1.55}}>
                      Supplier price {fmt2(Math.round(acAi.gross*100)/100)} including tax &divide; {(1+acAi.rate/100).toFixed(2)} = {fmt2(Math.round(acAi.cost*100)/100)} excluding tax, which is what goes in the field.
                    </div>
                  )}
                  {!!acAi.why&&<div style={{fontSize:13,color:"#29384A",lineHeight:1.6,marginTop:6}}>{acAi.why}</div>}
                  <div style={{fontSize:11,color:"#5A6C7E",fontStyle:"italic",marginTop:8,lineHeight:1.5}}>
                    An estimate of direct costs only. Overheads such as rent, salaries and insurance belong in Money out, not here.
                  </div>
                  <div style={{display:"flex",gap:8,marginTop:10,flexWrap:"wrap"}}>
                    <button style={Object.assign({},suggestBtn,{background:"#01236D"})}
                      onClick={function(){
                        fdRef.current.avgCost=String(Math.round(acAi.cost*100)/100);
                        saveToStorage();refreshLive();
                        setAcAi(null);
                        setAvgSalesVer(function(v){return v+1;});
                      }}>Use this figure</button>
                    <button style={{fontFamily:"inherit",fontSize:13,fontWeight:600,color:"#5A6C7E",background:"none",border:"1px solid #E3E8F0",borderRadius:6,padding:"5px 12px",cursor:"pointer"}}
                      onClick={function(){setAcAi(null);}}>Discard</button>
                  </div>
                </div>)}
          </div>
        )}
        {acOpen&&(
          <div style={{marginTop:8,background:"#EAF0F9",border:"1px solid #E3E8F0",borderRadius:6,padding:"12px 14px"}}>
            <div style={{fontSize:13,color:"#29384A",marginBottom:10,lineHeight:1.55}}>
              Divide the cost of delivering your sales by units sold. Use last year&rsquo;s figures if you have them, or what you expect for the year ahead.
            </div>
            <div style={{marginBottom:12}}>
              <button style={acMixOpen?Object.assign({},suggestBtn,{background:"#01236D"}):Object.assign({},suggestBtn,{background:"#fff",color:"#01236D",border:"1px solid #D0B16F"})}
                onClick={function(){setAcMixOpen(!acMixOpen);}}>
                {acMixOpen?"Close the mix":"I sell more than one thing"}
              </button>
              {acMixOpen&&<MixTable rows={acMix} setRows={setAcMix} amtLabel="Cost each" ph="e.g. Coffee"
                label="Use the same units you used for the sale price, so the two match."
                onUse={function(t){setAcTotal(String(Math.round(t.money)));setAcUnits(String(Math.round(t.qty)));setAcMixOpen(false);}}/>}
            </div>
            <div style={{fontSize:13,color:"#29384A",marginBottom:4}}>Total cost of making those sales ($)</div>
            <input style={Object.assign({},inp,{fontSize:15,maxWidth:260})} placeholder="e.g. 48000" value={acTotal}
              onChange={function(e){setAcTotal(e.target.value);}}/>
            {activeTaxRate()>0&&!salesTaxMode()&&(
              <div style={{display:"flex",alignItems:"center",gap:8,marginTop:7}}>
                <input type="checkbox" id="acIncl" checked={acIncl} style={{width:15,height:15,cursor:"pointer",accentColor:GREEN,flexShrink:0}}
                  onChange={function(e){setAcIncl(e.target.checked);}}/>
                <label htmlFor="acIncl" style={{fontSize:13,color:"#29384A",cursor:"pointer",lineHeight:1.45}}>That figure includes {taxLabel()}</label>
              </div>
            )}
            <div style={{fontSize:13,color:"#29384A",margin:"12px 0 4px"}}>Units sold over the same period</div>
            <input style={Object.assign({},inp,{fontSize:15,maxWidth:260})} placeholder={fcUnits>0?String(Math.round(fcUnits)):"e.g. 2400"} value={acUnits}
              onChange={function(e){setAcUnits(e.target.value);}}/>
            <div style={{fontSize:11,color:"#5A6C7E",marginTop:5,lineHeight:1.5}}>
              {fcUnits>0
                ? (usingTyped
                    ? <span>Using the {Math.round(typedUnits).toLocaleString()} units you entered. <button style={{fontFamily:"inherit",fontSize:11,color:"#01236D",background:"none",border:"none",padding:0,cursor:"pointer",textDecoration:"underline"}} onClick={function(){setAcUnits("");}}>Use my forecast of {Math.round(fcUnits).toLocaleString()} instead</button></span>
                    : <span>Leave blank to use your forecast of {Math.round(fcUnits).toLocaleString()} units.</span>)
                : <span>You have no forecast units entered yet, so put last year&rsquo;s figure here.</span>}
            </div>
            {cost!==null?(
              <div style={{marginTop:12,fontSize:13,color:"#29384A",lineHeight:1.6,borderTop:"1px solid #E3E8F0",paddingTop:10}}>
                {acIncl&&activeTaxRate()>0&&(
                  <div style={{marginBottom:4,color:"#5A6C7E"}}>{fmt(total)} including tax &divide; {(1+activeTaxRate()/100).toFixed(2)} = {fmt(Math.round(acNet))} excluding tax</div>
                )}
                {fmt(Math.round(acNet))} &divide; {Math.round(units).toLocaleString()} units = <strong style={{color:"#01236D",fontSize:17}}>{fmt2(Math.round(cost*100)/100)}</strong> per unit
                <div style={{marginTop:10}}>
                  <button style={Object.assign({},suggestBtn,{background:"#01236D"})}
                    onClick={function(){
                      fdRef.current.avgCost=String(Math.round(cost*100)/100);
                      saveToStorage();refreshLive();
                      setAcOpen(false);setAcTotal("");setAcUnits("");
                      setAvgSalesVer(function(v){return v+1;});
                    }}>Use this figure</button>
                </div>
              </div>
            ):(
              <div style={{marginTop:12,fontSize:13,color:"#5A6C7E",lineHeight:1.55,borderTop:"1px solid #E3E8F0",paddingTop:10}}>
                Enter both figures above and the average cost appears here.
              </div>
            )}
          </div>
        )}
      </div>
    );
  }

  function AvgPriceHelper(){
    // Deterministic arithmetic rather than a model call - instant, free, and it
    // cannot get the sum wrong. Units come from liveRows so the figure matches
    // the forecast, including monthly grids and goal-driven units.
    var fcUnits=(liveRows||[]).reduce(function(s,r){return s+(r.units||0);},0);
    var typedUnits=parseFloat(String(apUnits).replace(/[^0-9.]/g,""));
    var usingTyped=!isNaN(typedUnits)&&typedUnits>0;
    var units=usingTyped?typedUnits:fcUnits;
    var total=parseFloat(String(apTotal).replace(/[^0-9.-]/g,""));
    var apNet=(!isNaN(total)&&total>0)?(apIncl?exclOfTax(total):total):null;
    var price=(units>0&&apNet!==null)?apNet/units:null;
    return (
      <div style={{marginBottom:8}}>
        <div style={{display:"flex",gap:8,flexWrap:"wrap",alignItems:"center"}}>
          <button style={apOpen?Object.assign({},suggestBtn,{background:"#01236D"}):suggestBtn}
            onClick={function(){setApOpen(!apOpen);}}>
            {apOpen?"Close":"Help me work this out"}
          </button>
          <button style={apAiLoad?suggestBtnBusy:suggestBtn} disabled={apAiLoad}
            onClick={function(){suggestAvgPrice();}}>
            {apAiLoad?busyLabel("Working on it\u2026"):"Suggest with AI"}
          </button>
        </div>
        {!!apAi&&(
          <div style={{marginTop:8,background:"#EAF0F9",border:"1px solid #E3E8F0",borderRadius:6,padding:"12px 14px"}}>
            {apAi.error
              ?<div style={{fontSize:13,color:"#B14A38",lineHeight:1.55}}>{apAi.error}</div>
              :(<div>
                  <div style={{fontSize:13,color:"#29384A",lineHeight:1.6}}>
                    Suggested average price <strong style={{color:"#01236D",fontSize:15}}>{fmt2(Math.round(apAi.price*100)/100)}</strong>
                    {apAi.unit?<span> per {apAi.unit.replace(/\.$/,"")}</span>:null}
                  </div>
                  {apAi.rate>0&&(
                    <div style={{fontSize:13,color:"#5A6C7E",marginTop:4,lineHeight:1.55}}>
                      Market price {fmt2(Math.round(apAi.gross*100)/100)} including tax &divide; {(1+apAi.rate/100).toFixed(2)} = {fmt2(Math.round(apAi.price*100)/100)} excluding tax, which is what goes in the field.
                    </div>
                  )}
                  {!!apAi.why&&<div style={{fontSize:13,color:"#29384A",lineHeight:1.6,marginTop:6}}>{apAi.why}</div>}
                  <div style={{fontSize:11,color:"#5A6C7E",fontStyle:"italic",marginTop:8,lineHeight:1.5}}>
                    An estimate only. Check it against what you and your competitors actually charge before relying on it.
                  </div>
                  <div style={{display:"flex",gap:8,marginTop:10,flexWrap:"wrap"}}>
                    <button style={Object.assign({},suggestBtn,{background:"#01236D"})}
                      onClick={function(){
                        fdRef.current.avgPrice=String(Math.round(apAi.price*100)/100);
                        saveToStorage();refreshLive();
                        setApAi(null);
                        setAvgSalesVer(function(v){return v+1;});
                      }}>Use this figure</button>
                    <button style={{fontFamily:"inherit",fontSize:13,fontWeight:600,color:"#5A6C7E",background:"none",border:"1px solid #E3E8F0",borderRadius:6,padding:"5px 12px",cursor:"pointer"}}
                      onClick={function(){setApAi(null);}}>Discard</button>
                  </div>
                </div>)}
          </div>
        )}
        {apOpen&&(
          <div style={{marginTop:8,background:"#EAF0F9",border:"1px solid #E3E8F0",borderRadius:6,padding:"12px 14px"}}>
            <div style={{fontSize:13,color:"#29384A",marginBottom:10,lineHeight:1.55}}>
              Divide total sales by units sold. Use last year&rsquo;s figures if you have them, or what you expect for the year ahead.
            </div>
            <div style={{marginBottom:12}}>
              <button style={apMixOpen?Object.assign({},suggestBtn,{background:"#01236D"}):Object.assign({},suggestBtn,{background:"#fff",color:"#01236D",border:"1px solid #D0B16F"})}
                onClick={function(){setApMixOpen(!apMixOpen);}}>
                {apMixOpen?"Close the mix":"I sell more than one thing"}
              </button>
              {apMixOpen&&<MixTable rows={apMix} setRows={setApMix} amtLabel="Price each" ph="e.g. Coffee"
                label="A unit then means one average sale, whatever the customer bought."
                onUse={function(t){setApTotal(String(Math.round(t.money)));setApUnits(String(Math.round(t.qty)));setApMixOpen(false);}}/>}
            </div>
            <div style={{fontSize:13,color:"#29384A",marginBottom:4}}>Total sales ($)</div>
            <input style={Object.assign({},inp,{fontSize:15,maxWidth:260})} placeholder="e.g. 120000" value={apTotal}
              onChange={function(e){setApTotal(e.target.value);}}/>
            {activeTaxRate()>0&&!salesTaxMode()&&(
              <div style={{display:"flex",alignItems:"center",gap:8,marginTop:7}}>
                <input type="checkbox" id="apIncl" checked={apIncl} style={{width:15,height:15,cursor:"pointer",accentColor:GREEN,flexShrink:0}}
                  onChange={function(e){setApIncl(e.target.checked);}}/>
                <label htmlFor="apIncl" style={{fontSize:13,color:"#29384A",cursor:"pointer",lineHeight:1.45}}>That figure includes {taxLabel()}</label>
              </div>
            )}
            <div style={{fontSize:13,color:"#29384A",margin:"12px 0 4px"}}>Units sold over the same period</div>
            <input style={Object.assign({},inp,{fontSize:15,maxWidth:260})} placeholder={fcUnits>0?String(Math.round(fcUnits)):"e.g. 2400"} value={apUnits}
              onChange={function(e){setApUnits(e.target.value);}}/>
            <div style={{fontSize:11,color:"#5A6C7E",marginTop:5,lineHeight:1.5}}>
              {fcUnits>0
                ? (usingTyped
                    ? <span>Using the {Math.round(typedUnits).toLocaleString()} units you entered. <button style={{fontFamily:"inherit",fontSize:11,color:"#01236D",background:"none",border:"none",padding:0,cursor:"pointer",textDecoration:"underline"}} onClick={function(){setApUnits("");}}>Use my forecast of {Math.round(fcUnits).toLocaleString()} instead</button></span>
                    : <span>Leave blank to use your forecast of {Math.round(fcUnits).toLocaleString()} units.</span>)
                : <span>You have no forecast units entered yet, so put last year&rsquo;s figure here.</span>}
            </div>
            {price!==null?(
              <div style={{marginTop:12,fontSize:13,color:"#29384A",lineHeight:1.6,borderTop:"1px solid #E3E8F0",paddingTop:10}}>
                {apIncl&&activeTaxRate()>0&&(
                  <div style={{marginBottom:4,color:"#5A6C7E"}}>{fmt(total)} including tax &divide; {(1+activeTaxRate()/100).toFixed(2)} = {fmt(Math.round(apNet))} excluding tax</div>
                )}
                {fmt(Math.round(apNet))} &divide; {Math.round(units).toLocaleString()} units = <strong style={{color:"#01236D",fontSize:17}}>{fmt2(Math.round(price*100)/100)}</strong> per unit
                <div style={{marginTop:10}}>
                  <button style={Object.assign({},suggestBtn,{background:"#01236D"})}
                    onClick={function(){
                      fdRef.current.avgPrice=String(Math.round(price*100)/100);
                      saveToStorage();refreshLive();
                      setApOpen(false);setApTotal("");setApUnits("");
                      setAvgSalesVer(function(v){return v+1;});
                    }}>Use this figure</button>
                </div>
              </div>
            ):(
              <div style={{marginTop:12,fontSize:13,color:"#5A6C7E",lineHeight:1.55,borderTop:"1px solid #E3E8F0",paddingTop:10}}>
                Enter both figures above and the average price appears here.
              </div>
            )}
          </div>
        )}
      </div>
    );
  }

  // Only meaningful when the business is registered AND a rate has been set.
  // US prices are advertised tax-exclusive and the tax is added at the till, so
  // the "take the tax off" converter and the "includes tax" toggles - both
  // built for the New Zealand habit of quoting inclusive prices - do not apply.
  function salesTaxMode(){ return taxName==="Sales tax"; }

  function activeTaxRate(){
    if(!taxReg)return 0;
    var r=parseFloat(fdRef.current.taxRate)||0;
    return r>0?r:0;
  }
  function exclOfTax(v){
    var r=activeTaxRate();
    return r>0?v/(1+r/100):v;
  }

  // The converter lives inside the section reminder rather than sitting on its
  // own, so it is offered at the point the instruction is given. convOpen holds
  // the section key, so opening it in one section does not open the others.
  // Nothing is converted automatically: silently altering a typed number is
  // worse than making someone do the sum, because they cannot tell whether it
  // has been applied.
  // The forecast approximates tax. Approximations are fine in a forecast, but
  // the user has to know it is one - and be told where to correct it - or they
  // will present a figure to a bank or an accountant believing it is exact.
  function TaxMethodNote(){
    if(!taxReg)return null;
    var rate=activeTaxRate();
    var sales=salesTaxMode();
    var rows=(liveRows||[]);
    var totRev=rows.reduce(function(a,r){return a+(r.revProducts||0);},0);
    var totNp=rows.reduce(function(a,r){return a+(r.netProfit||0);},0);
    var totTeam=rows.reduce(function(a,r){return a+((r.expDetail&&r.expDetail.xTeam)||0);},0);
    var totTax=rows.reduce(function(a,r){return a+((r.txDetail&&r.txDetail.txTax)||0);},0);
    // Tax accrued over the year, which is what the formula produces. It differs
    // from the amount actually paid within the twelve months, because tax
    // earned near the end of the year falls due after the forecast ends.
    // Showing only the paid figure made the sum on screen look wrong.
    var accrued=rows.reduce(function(a,r){
      var base=sales?(r.revProducts||0):((r.netProfit||0)+((r.expDetail&&r.expDetail.xTeam)||0));
      return a+Math.round(base*rate/100);
    },0);
    return (
      <div style={{background:"#EAF0F9",border:"1px solid #E3E8F0",borderLeft:"4px solid #1B4FA8",borderRadius:6,padding:"13px 15px",marginTop:14}}>
        <div style={{fontSize:11,fontWeight:700,color:"#01236D",textTransform:"uppercase",letterSpacing:"0.07em",marginBottom:8}}>
          How your {taxLabel()} is worked out
        </div>
        {rate>0?(
          <div style={{fontSize:13,color:"#29384A",lineHeight:1.7}}>
            {sales?(
              <span><strong>Sales of products and services &times; {rate}%</strong>, each month. No credit is taken for tax paid on what you buy, and other income such as grants or interest is not included.</span>
            ):(
              <span><strong>(Net profit + Team) &times; {rate}%</strong>, each month. Wages are added back because employees do not charge {taxLabel()} on their labour, so there is none to reclaim. Contractors are not added back, on the basis that they are registered and charge {taxLabel()} you can reclaim &mdash; if yours are not registered, that will need adjusting.</span>
            )}
            {rows.length>0&&(
              <div style={{marginTop:8,paddingTop:8,borderTop:"1px solid #E3E8F0"}}>
                {sales
                  ? <span>Over 12 months: {fmt(totRev)} of sales &times; {rate}% </span>
                  : <span>Over 12 months: ({fmt(totNp)} + {fmt(totTeam)}) &times; {rate}% </span>}
                = <strong style={{color:"#01236D"}}>{fmt(accrued)}</strong> of {taxLabel()}.
                {Math.abs(Math.abs(totTax)-Math.abs(accrued))>1
                  ? (accrued<0
                      ? <span> Of that, <strong style={{color:"#01236D"}}>{fmt(Math.abs(totTax))}</strong> is refunded in the months you ticked above and appears in your cashflow. The rest relates to later months and is received after the forecast ends, so do not count on it within this year.</span>
                      : <span> Of that, <strong style={{color:"#01236D"}}>{fmt(Math.abs(totTax))}</strong> falls due in the months you ticked above and appears in your cashflow. The rest is earned late in the year and paid after the forecast ends, so hold it aside rather than treating it as spare cash.</span>)
                  : (accrued<0
                      ? <span> All of it is refunded in the months you ticked above.</span>
                      : <span> All of it falls due in the months you ticked above.</span>)}
              </div>
            )}
          </div>
        ):(
          <div style={{fontSize:13,color:"#B14A38",lineHeight:1.6}}>No rate entered yet, so no {taxLabel()} is being calculated.</div>
        )}
        <div style={{fontSize:13,color:"#29384A",lineHeight:1.6,marginTop:10,paddingTop:10,borderTop:"1px solid #E3E8F0"}}>
          <strong style={{color:"#01236D"}}>Please check this against your own situation.</strong> This is an estimate for forecasting, not a tax calculation. Rules on what is taxable, what can be reclaimed and when payment is due vary, and your accountant or tax authority is the authority on yours. If the figure is wrong, correct it using <strong>Tax payments other</strong> under Loans, Assets and Other &mdash; enter the difference there as a positive number for a refund or a negative one for a payment.
        </div>
      </div>
    );
  }

  function TaxExclNote(sectionKey,subject){
    if(!taxReg)return null;
    var rate=activeTaxRate();
    var open=convOpen===sectionKey;
    var raw=parseFloat(String(convAmt).replace(/[^0-9.-]/g,""));
    var ok=!isNaN(raw)&&raw!==0;
    var excl=ok?exclOfTax(raw):null;
    return (
      <div style={{fontSize:13,color:"#29384A",background:"#EAF0F9",border:"1px solid #E3E8F0",borderLeft:"3px solid #1B4FA8",borderRadius:6,padding:"8px 11px",marginBottom:12,lineHeight:1.5}}>
        <div style={{display:"flex",gap:12,alignItems:"center",justifyContent:"space-between",flexWrap:"wrap"}}>
          <span style={{flex:"1 1 240px",minWidth:0}}>
            {subject||"Amounts"} in this section should <strong style={{color:"#01236D"}}>exclude</strong> {taxLabel()}.
          </span>
          {rate>0&&!salesTaxMode()&&(
            <button style={{fontFamily:"inherit",fontSize:13,fontWeight:600,flexShrink:0,marginLeft:"auto",
              padding:"6px 12px",borderRadius:6,cursor:"pointer",
              border:"1px solid "+(open?"#01236D":"#D0B16F"),
              background:open?"#01236D":"#fff",color:open?"#fff":"#01236D"}}
              onClick={function(){setConvOpen(open?"":sectionKey);setConvAmt("");}}>
              {open?"Close":"Take the "+taxLabel()+" off an amount"}
            </button>
          )}
        </div>
        {open&&(
          <div style={{marginTop:10,paddingTop:10,borderTop:"1px solid #E3E8F0"}}>
            <div style={{marginBottom:6}}>If you know a figure with {taxLabel()} included, put it in here and use the amount that comes out.</div>
            <div style={{fontSize:13,color:"#29384A",marginBottom:4}}>Amount including {taxLabel()}</div>
            <input style={Object.assign({},inp,{fontSize:15,maxWidth:220})} placeholder="e.g. 115" value={convAmt}
              onChange={function(e){setConvAmt(e.target.value);}}/>
            {ok&&(
              <div style={{marginTop:10,fontSize:13,color:"#29384A",lineHeight:1.7}}>
                {fmt(raw)} &divide; {(1+rate/100).toFixed(2)} = <strong style={{color:"#01236D",fontSize:17}}>{fmt2(Math.round(excl*100)/100)}</strong> excluding {taxLabel()}
                <div style={{fontSize:13,color:"#5A6C7E",marginTop:3}}>The tax portion is {fmt(Math.round((raw-excl)*100)/100)} at {rate}%.</div>
              </div>
            )}
          </div>
        )}
      </div>
    );
  }

  function FinSummary(){
    if(!liveRows||!liveRows.length)return null;
    var closing=liveRows[liveRows.length-1].closingBalance||0;
    var low=liveRows[0],lowV=liveRows[0].closingBalance||0;
    liveRows.forEach(function(r){ if((r.closingBalance||0)<lowV){lowV=r.closingBalance||0;low=r;} });
    var rev=liveRows.reduce(function(s,r){return s+(r.revenue||0);},0);
    var np=liveRows.reduce(function(s,r){return s+(r.netProfit||0);},0);
    var neg=lowV<0;
    return (
      <div style={{background:neg?"#FDEEEB":"#EAF0F9",border:"1px solid "+(neg?"#F2CFC7":"#E3E8F0"),borderRadius:12,padding:"10px 18px",display:"flex",gap:18,flexWrap:"wrap",alignItems:"center",justifyContent:"space-between"}}>
        <div><div style={{fontSize:11,color:"#5A6C7E",textTransform:"uppercase",letterSpacing:"0.05em"}}>12-month revenue</div><div style={{fontSize:18,fontWeight:700,color:"#01236D"}} className="bpd-num bpd-pop">{fmt(rev)}</div></div>
        <div><div style={{fontSize:11,color:"#5A6C7E",textTransform:"uppercase",letterSpacing:"0.05em"}}>Net profit / (loss)</div><div style={{fontSize:18,fontWeight:700,color:np<0?"#B14A38":"#1F7A7C"}} className="bpd-num bpd-pop">{fmt(np)}</div></div>
        <div><div style={{fontSize:11,color:"#5A6C7E",textTransform:"uppercase",letterSpacing:"0.05em"}}>Closing balance</div><div style={{fontSize:15,fontWeight:700,color:closing<0?"#B14A38":"#1F7A7C"}}>{fmt(closing)}</div></div>
        <div><div style={{fontSize:11,color:"#5A6C7E",textTransform:"uppercase",letterSpacing:"0.05em"}}>Lowest month</div><div style={{fontSize:18,fontWeight:700,color:neg?"#B14A38":"#1F7A7C"}} className="bpd-num bpd-pop">{fmt(lowV)} <span style={{fontSize:11,fontWeight:500,color:"#5A6C7E"}}>{low.month}</span></div></div>
        {/* The shape, not just the totals. The strip already said where the
            year ends and where it dips; this says which months get you there,
            so the forecast can be watched building while the figures are
            typed instead of only on the Cashflow tab. Hand-drawn SVG rather
            than a chart component - it redraws on every keystroke. */}
        <div style={{flex:"0 0 auto"}}>
          <div style={{fontSize:11,color:"#5A6C7E",textTransform:"uppercase",letterSpacing:"0.05em",marginBottom:3}}>Cash by month</div>
          {(function(){
            var W=132,H=34,gap=2,n=liveRows.length;
            var vals=liveRows.map(function(r){return r.closingBalance||0;});
            var maxV=Math.max.apply(null,[0].concat(vals));
            var minV=Math.min.apply(null,[0].concat(vals));
            var range=(maxV-minV)||1;
            var zeroY=H*(maxV/range);
            var bw=(W-gap*(n-1))/n;
            return (<svg width={W} height={H} style={{display:"block"}} role="img"
              aria-label={"Closing bank balance by month, "+liveRows[0].month+" to "+liveRows[n-1].month}>
              {minV<0&&<line x1="0" y1={zeroY} x2={W} y2={zeroY} stroke="#E3C4BD" strokeWidth="1"/>}
              {vals.map(function(v,i){
                var y=v>=0?H*((maxV-v)/range):zeroY;
                var hh=Math.max(1,H*(Math.abs(v)/range));
                return <rect key={i} x={i*(bw+gap)} y={y} width={bw} height={hh} rx="1"
                  fill={v<0?"#B14A38":(low&&liveRows[i]===low&&neg?"#B14A38":"#1F7A7C")}/>;
              })}
            </svg>);
          })()}
        </div>
        {neg&&<div style={{fontSize:11,color:"#B14A38",flex:"1 1 200px",lineHeight:1.45}}>Cash goes negative in {low.month}. You may need funding, or to reduce costs, before then.</div>}
        {taxReg&&!((parseFloat(fdRef.current.taxRate)||0)>0)&&(
          <div style={{fontSize:11,color:"#B14A38",fontWeight:700,flex:"1 1 200px",lineHeight:1.45}}>
            No {taxLabel()} rate entered under Tax, so none is included. These figures overstate your cash.
          </div>
        )}
      </div>
    );
  }

  // Marks the three AI helpers that cost nothing. Only shown to people who
  // have not paid - to a customer with access every button is free, so the tag
  // would be noise.
  function FreeTag(){
    if(hasAi())return null;
    return (
      <span style={{fontSize:10,fontWeight:800,letterSpacing:"0.06em",textTransform:"uppercase",
        color:"#1C6E70",background:"#E6F2F1",border:"1px solid #BFDEDA",
        borderRadius:999,padding:"3px 8px",marginLeft:8,whiteSpace:"nowrap"}}>Free to try</span>
    );
  }

  // Standing notice in the banner for anyone without AI access. Without it the
  // only way to learn the AI is paid is to press a button and be refused, which
  // is a poor way to find out what something costs.
  function AiAccessPill(){
    var state=aiAccess();
    // A customer who has paid used to get an empty space here, which reads as
    // "did it work?" rather than as reassurance. This is the quiet other half
    // of the pill: the same slot, no price, no link, and the date their three
    // months run out - the one fact they cannot get anywhere else in the app.
    if(state==="ok"){
      var until="",shortUntil="";
      try{
        var exp=parseInt(localStorage.getItem("bpd_access_expiry")||"0",10)||0;
        if(exp){
          var d=new Date(exp);
          var mo=["January","February","March","April","May","June","July","August","September","October","November","December"];
          until=d.getDate()+" "+mo[d.getMonth()]+" "+d.getFullYear();
          shortUntil=d.getDate()+" "+mo[d.getMonth()].slice(0,3)+" "+d.getFullYear();
        }
      }catch(e){}
      var onTag={fontFamily:"inherit",fontSize:12.5,fontWeight:700,padding:"7px 13px",borderRadius:999,
        whiteSpace:"nowrap",display:"inline-flex",alignItems:"center",gap:6,
        background:"#E6F2F1",border:"1px solid #BFDEDA",color:"#1C6E70"};
      return (
        <span className="bpd-tip" style={{position:"relative",display:"inline-flex"}}>
          <span style={onTag} aria-describedby="bpd-tip-on">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" style={{flexShrink:0}}><path d="M20 6 9 17l-5-5"/></svg>
            {shortUntil?("Full AI until "+shortUntil):"Full AI active"}
          </span>
          <span className="bpd-tip-msg" role="tooltip" id="bpd-tip-on">
            Every Suggest button and Generate Plan are switched on in this browser{until?(", until "+until):""}.
          </span>
        </span>
      );
    }
    var pill={fontFamily:"inherit",fontSize:13,fontWeight:700,padding:"9px 15px",borderRadius:999,
      cursor:"pointer",whiteSpace:"nowrap",display:"inline-flex",alignItems:"center",gap:7,
      background:"#FBF4E6",border:"1px solid #E8D6AC",color:"#8A6A1F",textDecoration:"none"};
    // The pill alone used to be a bare link to Stripe, which meant a customer
    // who had already paid and was opening the app on a second device had no
    // visible way to say so - the only control on screen asked them to buy
    // again. The quiet link beside it is that way out, and it is the reason
    // the landing page no longer needs an "Already paid?" of its own.
    var paidLink={fontFamily:"inherit",fontSize:12.5,fontWeight:700,color:"#5A6C7E",
      textDecoration:"underline",whiteSpace:"nowrap"};
    return (
      <span style={{display:"inline-flex",alignItems:"center",gap:9}}>
      <span className="bpd-tip" style={{position:"relative",display:"inline-flex"}}>
        <a href="https://b-plandiy.com/#pricing" style={pill} aria-describedby="bpd-tip-ai">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{flexShrink:0}}><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
          {state==="expired"?"Renew the full AI":"Unlock full AI – from $29"}
        </a>
        <span className="bpd-tip-msg" role="tooltip" id="bpd-tip-ai">
          The plan, the 12-month forecast and three AI suggestions are free. Every other Suggest, and Generate Plan, are the full AI &mdash; $29 for one month, $79 for three.
          {state==="expired"?" Yours has run out; enter your email at b-plandiy.com/verify.html to switch it back on after renewing.":""}
        </span>
      </span>
      <a href="/verify.html" style={paidLink}>Already paid?</a>
      </span>
    );
  }

  // Two standing warnings, both about work the customer could lose. Neither is
  // a tooltip: on a phone there is no hover, and these are exactly the messages
  // that must not depend on one.
  // Dialog behaviour for the overlays. None of the four had role="dialog",
  // aria-modal, an Escape handler, a focus move or a scroll lock, so Tab walked
  // straight out into the form behind them and Escape - the universal dismiss -
  // did nothing anywhere in the app.
  function useDialog(open,onClose){
    var boxRef=useRef(null);
    useEffect(function(){
      if(!open)return;
      var prevFocus=document.activeElement;
      var prevOverflow=document.body.style.overflow;
      document.body.style.overflow="hidden";
      var box=boxRef.current;
      if(box){
        var first=box.querySelector("input,textarea,select,button,[href]");
        if(first&&first.focus)first.focus();
        else{box.setAttribute("tabindex","-1");box.focus();}
      }
      function onKey(e){
        if(e.key==="Escape"){ e.stopPropagation(); if(onClose)onClose(); return; }
        if(e.key!=="Tab"||!boxRef.current)return;
        var f=boxRef.current.querySelectorAll('input:not([disabled]),textarea:not([disabled]),select:not([disabled]),button:not([disabled]),[href],[tabindex]:not([tabindex="-1"])');
        if(!f.length)return;
        var a=f[0],z=f[f.length-1];
        if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus();}
        else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus();}
      }
      document.addEventListener("keydown",onKey,true);
      return function(){
        document.removeEventListener("keydown",onKey,true);
        document.body.style.overflow=prevOverflow;
        if(prevFocus&&prevFocus.focus)try{prevFocus.focus();}catch(e){}
      };
    },[open]);
    return boxRef;
  }

  function StorageWarnings(){
    var bar={fontFamily:"inherit",fontSize:13.5,lineHeight:1.5,padding:"11px 14px",
      borderRadius:8,marginBottom:10,display:"flex",alignItems:"flex-start",gap:10};
    if(!saveBroke&&!staleTab&&!showStorageNote)return null;
    var act={fontFamily:"inherit",fontSize:13,fontWeight:700,padding:"8px 14px",borderRadius:6,cursor:"pointer",whiteSpace:"nowrap"};
    return (<div style={{marginBottom:4}}>
      {showStorageNote&&(
        <div style={Object.assign({},bar,{background:"#EAF0F9",border:"1px solid #CFE0F2",color:"#01236D",flexDirection:"column",alignItems:"stretch",gap:10})}>
          <div>
            <strong>Your plan is saved on this device as you type.</strong> We never see it and
            keep no copy &mdash; that is what keeps it private, but it also means this browser is
            the only place it exists. Back up your plan whenever you finish a session.
          </div>
          <div style={{display:"flex",gap:10,flexWrap:"wrap"}}>
            <button style={Object.assign({},act,{background:"#01236D",color:"#fff",border:"none"})} onClick={function(){dismissStorageNote();exportData();}}>Back up my plan</button>
            <button style={Object.assign({},act,{background:"none",color:"#01236D",border:"1px solid #CFE0F2"})} onClick={dismissStorageNote}>Got it</button>
          </div>
        </div>
      )}
      {saveBroke&&(
        <div role="alert" style={Object.assign({},bar,{background:"#FDEEEB",border:"1px solid #F2CFC7",color:"#8C3A2B"})}>
          <span aria-hidden="true" style={{flexShrink:0,fontWeight:700}}>!</span>
          <span><strong>Your work is no longer being saved on this device.</strong> The browser has run out of room. Back up your plan now, then remove your logo or start a new plan to free space.</span>
        </div>
      )}
      {staleTab&&(
        <div role="alert" style={Object.assign({},bar,{background:"#FBF4E6",border:"1px solid #E8D6AC",color:"#7A5E18"})}>
          <span aria-hidden="true" style={{flexShrink:0,fontWeight:700}}>!</span>
          <span><strong>This plan was changed in another tab.</strong> To avoid overwriting that work, back up your plan here, then reload this page to pick up the newer version.</span>
        </div>
      )}
    </div>);
  }

  // Deliberately not part of the plan document. The plan is what someone sends
  // to a bank; this is what they would rather the bank did not read. Keeping it
  // on screen, and out of the Word export, is what makes it safe to be honest.
  function HealthCheck(){
    var h=healthFacts();
    var saved=hcText||fdRef.current._healthCheck||"";
    var wrap={background:"#fff",border:"1px solid #E3E8F0",borderRadius:12,padding:"22px 24px"};
    if(!h){
      return (<div style={wrap}><div style={{fontSize:14.5,color:"#5A6C7E",lineHeight:1.6}}>
        Enter your figures in the <strong>Details</strong> tab first. The check reads your forecast, so it needs one to read.
      </div></div>);
    }
    return (<div style={wrap}>
      <div style={{fontSize:18,fontWeight:700,color:"#01236D",marginBottom:6}}>What would an accountant ask?</div>
      <div style={{fontSize:14,color:"#5A6C7E",lineHeight:1.6,marginBottom:16,maxWidth:"62ch"}}>
        A review of your own figures &mdash; where the forecast looks thin, what it leaves out, and what to do about it.
        This is for you. It is not part of the plan you download, and nobody else sees it.
      </div>
      <div style={{display:"flex",gap:12,alignItems:"center",flexWrap:"wrap",marginBottom:saved?18:0}}>
        <button style={hcLoad?suggestBtnBusy:Object.assign({},suggestBtn,{background:"#01236D",fontSize:15,padding:"11px 22px"})}
          disabled={hcLoad} onClick={function(){runHealthCheck();}}>
          {hcLoad?busyLabel("Reading your forecast\u2026"):(saved?"Check it again":"Check my plan")}
        </button>
        {!hasAi()&&<span style={{fontSize:12.5,color:"#5A6C7E"}}>Included with AI access</span>}
      </div>
      {saved&&(
        <div style={{borderTop:"1px solid #E3E8F0",paddingTop:16}}>
          {saved.split("\n").map(function(ln,i){
            var t=ln.trim();
            if(!t)return null;
            var num=t.match(/^(\d+)[.)]\s*(.*)$/);
            if(num){
              return (<div key={i} style={{display:"flex",gap:12,marginBottom:12,alignItems:"flex-start"}}>
                <span style={{flexShrink:0,width:24,height:24,borderRadius:"50%",background:"#FBF4E6",border:"1px solid #E8D6AC",
                  color:"#7A5E18",fontSize:12.5,fontWeight:700,display:"flex",alignItems:"center",justifyContent:"center"}}>{num[1]}</span>
                <span style={{fontSize:14.5,color:"#29384A",lineHeight:1.65,maxWidth:"62ch"}}>{num[2]}</span>
              </div>);
            }
            return <p key={i} style={{fontSize:14.5,color:"#29384A",lineHeight:1.65,margin:"0 0 12px",maxWidth:"62ch"}}>{t}</p>;
          })}
          <div style={{fontSize:12.5,color:"#5A6C7E",borderTop:"1px solid #E3E8F0",paddingTop:12,marginTop:4,lineHeight:1.55}}>
            Based only on the figures in your forecast. It cannot know your market, your contracts or your circumstances &mdash; treat it as a second opinion, not advice.
          </div>
        </div>
      )}
    </div>);
  }

  // Shown only while the four drivers are still empty - once someone has their
  // own figures in, an offer to estimate them is noise.
  function StartingFigures(){
    var f=fdRef.current;
    // Hidden only once the figures it offers are all in. It used to go the
    // moment ANY one of them was entered, taking the help away from the
    // person half way through and stuck - the one who needs it most.
    var allEntered=["avgPrice","avgCost","month1Units"].every(function(k){return String(f[k]||"").trim();});
    if(allEntered&&!sfData&&!sfLoad)return null;
    var box={background:"#FBF4E6",border:"1px solid #E8D6AC",borderRadius:10,padding:"16px 18px",marginBottom:18};
    var rowS={display:"flex",alignItems:"baseline",gap:10,padding:"9px 0",borderBottom:"1px solid #EFE2C6",flexWrap:"wrap"};
    var lab={fontSize:12.5,color:"#7A5E18",minWidth:132,fontWeight:600};
    var val={fontSize:17,fontWeight:700,color:"#01236D",fontVariantNumeric:"tabular-nums"};
    var why={fontSize:12.5,color:"#5A6C7E",flex:"1 1 220px",lineHeight:1.5};
    var cur=fdRef.current.currencySym||"$";
    function row(k,label,prefix,suffix){
      var d=sfData[k]; if(!d)return null;
      return (<div key={k} style={rowS}>
        <span style={lab}>{label}</span>
        <span style={val}>{(prefix||"")+d.v+(suffix||"")}</span>
        <span style={why}>{d.why}</span>
      </div>);
    }
    return (<div style={box}>
      {!sfData?(
        <div style={{display:"flex",alignItems:"flex-start",gap:14,flexWrap:"wrap"}}>
          <div style={{flex:"1 1 320px"}}>
            <div style={{fontSize:15,fontWeight:700,color:"#7A5E18",marginBottom:4}}>Not sure where to start?</div>
            <div style={{fontSize:13.5,color:"#5A6C7E",lineHeight:1.55}}>
              The forecast runs on four figures: what you charge, what it costs you, how many {unitMany()} you sell{finDetail?" in month one, and how fast that grows":" once you are up to speed, and how many months it takes to get there"}.
              We can suggest a starting set for a business like yours to correct, rather than leaving you a blank page.
              Prices and costs exclude {taxLabel()} &mdash; the forecast adds it separately if you are registered, which you tell us under Tax.
              {goalUnitsYear()>0?(" Your Step 4 goals estimate about "+goalUnitsYear().toLocaleString()+" extra units a year. These four figures are your base trading level, and those goal units are added on top where you switch them on below."):""}
            </div>
          </div>
          <button style={sfLoad?suggestBtnBusy:suggestBtn} disabled={sfLoad} onClick={function(){suggestStartingFigures();}}>
            {sfLoad?busyLabel("Working on it\u2026"):"Suggest starting figures"}
          </button>
          {FreeTag()}
        </div>
      ):(
        <div>
          <div style={{fontSize:15,fontWeight:700,color:"#7A5E18",marginBottom:2}}>A starting point &mdash; not a forecast</div>
          <div style={{fontSize:13,color:"#5A6C7E",lineHeight:1.55,marginBottom:10}}>
            These are estimates for a business like yours, and the AI does not know your suppliers, your prices or your patch. Replace any of them with your own figures &mdash; that is what makes the forecast yours.
          </div>
          <div style={{fontSize:12.5,color:"#7A5E18",background:"#FDF8EE",border:"1px solid #EFE2C6",borderRadius:6,padding:"7px 10px",marginBottom:10,lineHeight:1.5}}>
            The price and cost below exclude {taxLabel()}. If the figure you have in mind includes it, take it off before comparing.
            {goalUnitsYear()>0?(" The units figure is your base trading level: the "+goalUnitsYear().toLocaleString()+" extra units a year from your goals are added on top, not included here."):""}
          </div>
          {row("PRICE","Price per "+unitOne(),cur)}
          {row("COST","Cost per "+unitOne(),cur)}
          {row("UNITS",cap(unitMany())+(finDetail?" in month 1":" a month once up to speed"))}
          {finDetail?row("GROWTH","Growth a month","","%"):row("RAMP","Months to get there")}
          <div style={{display:"flex",gap:12,alignItems:"center",marginTop:14,flexWrap:"wrap"}}>
            <button style={Object.assign({},suggestBtn,{background:"#01236D"})} onClick={applyStartingFigures}>Use these figures</button>
            <button style={{fontFamily:"inherit",fontSize:13.5,color:"#5A6C7E",background:"none",border:"none",cursor:"pointer",textDecoration:"underline",padding:0}}
              onClick={function(){setSfData(null);}}>No thanks, I will enter my own</button>
          </div>
        </div>
      )}
    </div>);
  }

  // Monthly increase rows for the simple (non-grid) path.
  //
  // calcCashflow has always compounded f.unitGrowth, f.priceInc and f.costInc
  // month on month, but none of the three had an input anywhere in the app -
  // the only "Apply growth %" box lives inside the monthly grids, where these
  // three keys are ignored. So a rising price or a supplier increase could not
  // be expressed at all without switching to a twelve-cell grid.
  //
  // Only rendered on the simple path, because the engine ignores these the
  // moment a monthly grid is in use.
  function IncreaseRow(key,label,help){
    return (
      <div style={{display:"flex",alignItems:"center",gap:8,marginTop:10,flexWrap:"wrap"}}>
        <span style={{fontSize:13,color:"#29384A",flexShrink:0}}>{label}</span>
        <input key={key+"-"+avgSalesVer} aria-label={label}
          style={Object.assign({},inp,{width:78,textAlign:"right"})}
          defaultValue={fdRef.current[key]||""} placeholder="e.g. 5"
          onChange={function(e){fdRef.current[key]=e.target.value;saveToStorage();refreshLive();}}/>
        <span style={{fontSize:13,color:"#5A6C7E",flex:"1 1 200px",lineHeight:1.5}}>{help}</span>
      </div>
    );
  }

  var ANDI = {
    targetCustomer:{t:"a target customer",n:"Target customer",
      p:["Describe the people most likely to buy from you - not everyone who could, the ones who actually will.",
         "Where they are, what they do, and what makes them reach for what you sell. The narrower you are here, the easier every later decision gets."],
      eg:"People who have come out for a couple of hours and want a quality flat white without leaving the market to find a cafe."},
    marketOpportunity:{t:"a target market opportunity",n:"Target market opportunity",
      p:["Roughly how many of those customers there are, and why there is room for you.",
         "How wide you count depends on the business - a market stall might count the people through the gate on a Saturday, a software product might count a whole country. Either way, show that enough of the right customers exist, that you can reach them, and that something is currently missing for them."],
      eg:"The Growers Market draws several hundred people each Saturday and has no decent coffee on site."},
    problemGap:{t:"the problem or gap",n:"The problem or gap",
      p:["What is going wrong for your customers today, in their words rather than yours.",
         "A gap is something people already put up with. If nobody is working around anything, there may not be a gap to fill."]},
    competitors:{t:"a competitor",n:"Competitors",
      p:["Who your customers would go to if you did not exist. Include the lazy option - staying home, going without, doing it themselves.",
         "Name two or three and be fair about what they do well. A plan that says the competition is useless reads as someone who has not looked."]},
    competitiveAdvantage:{t:"a competitive advantage",n:"Competitive advantage",
      p:["The reason someone picks you over the ones you just named - and it has to be something they would actually notice.",
         "Cheaper, closer, faster, better, or simply there when the others are not. If it would take a competitor a year to copy, it is a real advantage."],
      eg:"The cart goes to where the customers already are, so they never have to leave the event."},
    swot:{t:"a SWOT",n:"SWOT",
      p:["Strengths and weaknesses sit inside the business and you control them. Opportunities and threats sit outside it and you do not.",
         "The useful half is weaknesses and threats. Anyone reading this already assumes you rate your strengths."]},
    ip:{t:"intellectual property",n:"Intellectual property",
      p:["Anything the business owns that a competitor cannot simply copy - a registered name or logo, a recipe, a customer list, software you wrote.",
         "Most small businesses have less than they think, and that is fine. Leave it blank rather than stretching."]},
    vision:{t:"a vision",n:"Vision",
      p:["Where you want the business to be in three to five years, written as if it has already happened.",
         "One or two sentences. It is a direction to steer by, not a promise to anyone."],
      eg:"By 2028, be the most trusted coffee cart for weekend market shoppers across Northland."},
    positionStatement:{t:"a position statement",n:"Position statement",
      p:["One or two sentences saying who you serve, what you offer them, and why they would pick you over the alternatives.",
         "It is the answer you would give someone at a barbecue who asked what your business does."],
      eg:"For coffee lovers at markets and events who want a barista coffee, Rolling Beans is a mobile espresso cart that brings cafe quality straight to them."},
    values:{t:"a value",n:"Values",
      p:["The handful of things you will not trade away when it gets hard. Three or four, no more.",
         "A real value costs you something. If it rules nothing out and costs nothing to keep, it is not telling a reader anything."],
      eg:"We do not cancel - if the market is on, the cart is there, even on a wet Saturday for eight customers."},
    goals:{t:"a goal",n:"Goals",
      p:["Three to six things you will actually do in the next year, each with a number and a date on it.",
         "Grow sales is a wish. Secure a regular Saturday site by March is a goal - you will know on the day whether you did it."]},
    goalSales:{t:"extra sales from a goal",n:"Extra sales from a goal",
      p:["How many more units this goal sells over twelve months, on top of the sales already in your Step 5 figures.",
         "Nothing here reaches the forecast until you tick the box in Step 5 that adds the extra units from your Step 4 goals. That switch exists because many people have already built the growth into the figures they typed, and counting it twice is the easiest mistake to make on this screen.",
         "Each goal has its own start month and build-up, so a goal that starts in month eight only delivers part of its year inside this forecast."]},
    goalExpenses:{t:"the cost of a goal",n:"The cost of a goal",
      p:["What this goal will cost you that you are not already spending.",
         "Being honest here is what turns a goal into a plan. If it needs $4,000 you do not have, better to find that out now than in June."]},
    assets:{t:"equipment you own",n:"Equipment you own",
      p:["Equipment you already own and will keep using - the van, the machine, the laptop.",
         "Enter what it is worth now, not what you paid. If it has been in the business a while, that is its written down value after depreciation."]},
    depreciation:{t:"depreciation",n:"Depreciation",
      p:["How much value has already been written off this asset in earlier years.",
         "Original cost less depreciation to date gives what it is worth in your books today. Your accountant's last set of financials will show it."]},
    debtors:{t:"money owed to you",n:"Money owed to you",
      p:["Money customers already owe you for work you have done but have not been paid for.",
         "It is not in your bank yet, so the forecast treats it as cash arriving later rather than money you have now."]},
    creditors:{t:"money you owe",n:"Money you owe",
      p:["Bills you have received but not yet paid - suppliers, contractors, anything on account.",
         "The mirror of the line above. If customers pay you in 60 days and your suppliers want paying in 7, you are funding that gap yourself."]},
    drawings:{t:"drawings",n:"Drawings",
      p:["What you take out of the business to live on.",
         "If you are a sole trader this is not a wage and not an expense - it comes out of profit. Leaving it out is the most common way a forecast flatters itself."]},
    expenses:{t:"a monthly expense",n:"Monthly expenses",
      p:["The costs that turn up whether you sell anything or not - rent, insurance, phone, subscriptions, accounting.",
         "Leave out the cost of the thing you sell. That belongs in the cost per sale, because it only happens when a sale does."]}
  };

  // ------------------------------------------------------------------
  // Andi - the figure from the logo, used to explain the wording. The name
  // is spelled through the middle of B-pl(andi)y.
  //
  // Written help rather than an AI call: these questions have one right
  // answer each, the set is finite, and someone stuck on "what is a position
  // statement" wants the same two sentences every time, instantly, whether
  // or not they have paid for the AI.
  //
  // It never appears unasked. That was Clippy's actual sin.
  // ------------------------------------------------------------------
  function AndiSvg(h){
    return (<svg viewBox="0 0 323 372" style={{height:h,width:"auto",display:"block",margin:"0 auto"}} aria-hidden="true" focusable="false">
      <path d="M93.6 366.1C93.2 365.6 93.5 363.9 94.1 362.3C94.7 360.8 96.0 355.3 97.1 350.1C98.2 344.9 99.3 340.3 99.6 339.8C100.2 338.8 102.7 321.3 104.5 305.0C106.9 282.9 106.2 270.6 101.0 248.0C99.7 242.8 98.5 237.5 98.3 236.3C98.0 235.1 95.1 231.3 91.9 227.8C88.7 224.3 86.0 221.3 86.0 221.0C86.0 220.7 85.2 219.8 84.2 218.9C82.1 217.0 54.3 186.8 46.9 178.3C45.4 176.6 43.9 175.1 43.4 174.9C42.9 174.7 41.3 172.8 39.9 170.7C38.4 168.6 34.1 163.7 30.3 159.7C23.9 153.1 20.8 149.7 9.8 137.1C5.7 132.5 4.7 128.4 7.8 129.4C8.8 129.8 13.9 132.8 19.2 136.3C24.5 139.7 30.1 143.3 31.6 144.2C33.2 145.1 40.1 149.5 47.0 153.9C53.9 158.3 63.1 164.0 67.5 166.7C71.9 169.3 76.2 171.9 77.1 172.5C78.0 173.0 82.1 175.5 86.1 177.9C90.2 180.3 95.1 183.3 97.0 184.5C98.9 185.8 104.5 189.2 109.5 192.0L118.5 197.2L136.5 196.7C150.2 196.4 155.4 195.9 158.5 194.6C162.5 192.9 166.7 188.9 178.0 176.2C181.6 172.1 186.4 166.7 188.7 164.2C191.1 161.6 194.2 157.7 195.7 155.6C197.2 153.4 199.8 150.3 201.4 148.6C206.9 142.7 221.5 126.4 227.5 119.5C236.3 109.3 242.0 103.6 242.7 104.3C243.0 104.7 240.7 110.6 237.6 117.4C234.5 124.3 232.0 130.4 232.0 131.0C232.0 131.5 231.7 132.0 231.2 132.0C230.8 132.0 229.6 134.1 228.6 136.8C227.5 139.4 221.8 151.4 216.0 163.5C210.1 175.6 202.3 191.8 198.7 199.5C195.1 207.2 190.0 217.5 187.5 222.3C183.2 230.4 182.7 231.9 181.9 241.3C179.2 272.9 172.6 306.5 162.0 342.5C159.6 351.0 155.6 362.1 154.2 364.8L152.9 367.0L123.5 367.0C106.8 367.0 93.9 366.6 93.6 366.1Z" fill="currentColor"/>
      <path d="M127.7 183.9C119.1 182.5 111.5 176.9 107.5 168.9C102.7 159.6 103.0 147.4 108.2 139.8C109.2 138.4 110.0 136.8 110.0 136.3C110.0 132.9 123.2 125.8 130.7 125.2C148.2 123.7 162.0 137.1 162.0 155.4C162.0 170.6 152.0 181.2 135.0 184.3C133.6 184.5 130.4 184.4 127.7 183.9Z" fill="currentColor"/>
      <path d="M245.0 92.1C245.0 91.6 245.5 89.9 246.1 88.3C248.9 80.9 254.1 62.5 253.8 60.6C253.5 58.7 249.1 54.9 234.8 44.3C232.1 42.4 230.0 40.5 230.0 40.0C230.0 38.5 234.5 38.0 247.6 38.0C256.9 38.0 261.0 37.6 261.7 36.8C262.8 35.4 269.2 18.0 271.2 11.0C271.9 8.5 272.9 6.5 273.4 6.5C274.0 6.5 276.7 13.5 279.6 22.0L284.7 37.5L300.3 38.0C309.3 38.3 316.4 38.9 317.0 39.6C317.7 40.3 315.2 42.7 308.3 47.8C302.9 51.7 297.2 56.0 295.6 57.3L292.7 59.7L297.0 74.8C299.4 83.2 301.0 90.3 300.7 90.7C300.0 91.4 289.2 84.4 280.7 77.8C275.6 73.8 273.0 73.2 270.8 75.2C270.1 75.9 267.5 77.8 265.0 79.5C262.5 81.1 258.5 84.0 256.0 86.0C251.3 89.8 246.4 93.0 245.5 93.0C245.2 93.0 245.0 92.6 245.0 92.1Z" fill="currentColor"/></svg>);
  }

  // The chips only help once you are looking at the field they sit beside.
  // This says help exists at all, before anyone is stuck.
  // The five walkthroughs. Chapter times are measured from the finished files,
  // not estimated, so a jump-in link lands on the first word of its chapter.
  // Which walkthrough chapter answers each note. Three of them live in the
  // Step 1 video rather than their own step's: the app asks about the problem
  // or gap, the position statement and intellectual property in Business
  // Details, even though the notes are grouped by where they are explained.
  var HELP_JUMP = {
    problemGap:[1,32], positionStatement:[1,57], ip:[1,88],
    targetCustomer:[2,28], marketOpportunity:[2,56], competitors:[2,88], competitiveAdvantage:[2,119],
    vision:[3,23], values:[3,52], swot:[3,93], goals:[3,122],
    goalSales:[4,21], goalExpenses:[4,56],
    debtors:[5,65], creditors:[5,80], assets:[5,101], depreciation:[5,116],
    drawings:[5,149], expenses:[5,217]
  };

  var HELP_VIDEOS = [
    {n:1, step:"1", name:"Business Details", dur:"1:51", src:"help/help-step1.mp4", chapters:[{t:0,l:"Where your plan lives"},{t:32,l:"The problem or gap"},{t:57,l:"Position statement"},{t:88,l:"Intellectual property"}]},
    {n:2, step:"2", name:"Market & Customers", dur:"2:31", src:"help/help-step2.mp4", chapters:[{t:0,l:"What this step is for"},{t:28,l:"Target customer"},{t:56,l:"Target market opportunity"},{t:88,l:"Competitors"},{t:119,l:"Competitive advantage"}]},
    {n:3, step:"3", name:"Vision & Strategy", dur:"2:36", src:"help/help-step3.mp4", chapters:[{t:0,l:"What this step is for"},{t:23,l:"Vision"},{t:52,l:"Values"},{t:93,l:"SWOT"},{t:122,l:"Goals, and why Step 4 depends on them"}]},
    {n:4, step:"4", name:"Making it Happen", dur:"1:48", src:"help/help-step4.mp4", chapters:[{t:0,l:"What this step is for"},{t:21,l:"Extra sales from a goal"},{t:56,l:"The cost of a goal"},{t:80,l:"How this becomes the forecast"}]},
    {n:5, step:"5", name:"Financial Information", dur:"4:29", src:"help/help-step5.mp4", chapters:[{t:0,l:"What to have ready"},{t:24,l:"How much you need to start or grow"},{t:51,l:"Cash in the bank on day one"},{t:65,l:"Money owed to you"},{t:80,l:"Money you owe"},{t:101,l:"Equipment and vehicles you own"},{t:116,l:"Depreciation"},{t:137,l:"Loans owing on day one"},{t:149,l:"Drawings"},{t:168,l:"Tax"},{t:217,l:"Monthly expenses"},{t:236,l:"Why profit and cash are different"}]}
  ];

  var HELP_GROUPS = [
    {s:"Step 2 - Market & customers", ids:["targetCustomer","marketOpportunity","problemGap","competitors","competitiveAdvantage"]},
    {s:"Step 3 - Vision & strategy",  ids:["vision","positionStatement","values","swot","ip","goals"]},
    {s:"Step 4 - Making it happen",   ids:["goalSales","goalExpenses"]},
    {s:"Step 5 - Finances",           ids:["assets","depreciation","debtors","creditors","drawings","expenses"]}
  ];

  function HelpChip(){
    return (
      <button type="button" onClick={function(){setShowHelp(true);}} aria-label="Help"
        style={{display:"inline-flex",alignItems:"center",gap:6,background:"#FBF6EA",
          border:"1px solid #E8D6AC",borderRadius:999,padding:"9px 16px 9px 13px",
          cursor:"pointer",fontFamily:"inherit",fontSize:14,fontWeight:700,color:"#8C6B1F",
          whiteSpace:"nowrap",marginRight:10}}>
        {AndiSvg(17)}Help
      </button>
    );
  }

  // Door two: the tour before you start, offered once per step and then gone.
  function StepVideoBar(n){
    if(barHide[n])return null;
    var v=HELP_VIDEOS.filter(function(x){return x.n===n;})[0];
    if(!v)return null;
    return (
      <div style={{display:"flex",alignItems:"center",gap:10,background:"#FBF6EA",
        border:"1px solid #E8D6AC",borderRadius:9,padding:"9px 12px",marginBottom:18,flexWrap:"wrap"}}>
        <span style={{fontSize:13,color:"#29384A"}}>New to this step?</span>
        <button type="button" onClick={function(){openHelpAt(n,0);}}
          style={{fontFamily:"inherit",fontSize:13,fontWeight:700,color:"#01236D",background:"none",
            border:"none",padding:0,cursor:"pointer",textDecoration:"underline"}}>
          Watch the {v.dur} walkthrough
        </button>
        <button type="button" onClick={function(){hideBar(n);}} aria-label="Hide this"
          style={{marginLeft:"auto",fontFamily:"inherit",fontSize:16,lineHeight:1,color:"#5A6C7E",
            background:"none",border:"none",cursor:"pointer",padding:"0 2px"}}>&times;</button>
      </div>
    );
  }

  function HelpCentre(){
    var dlgRef=useDialog(showHelp,function(){setShowHelp(false);});
    if(!showHelp)return null;
    var hd={fontSize:11,fontWeight:800,letterSpacing:"0.08em",textTransform:"uppercase",
      color:"#5A6C7E",margin:"20px 0 8px"};
    return (
      <div className="bpd-overlay" role="dialog" aria-modal="true" aria-label="Help"
        style={{position:"fixed",top:0,left:0,right:0,bottom:0,background:"rgba(1,35,109,0.45)",
          display:"flex",alignItems:"flex-start",justifyContent:"center",padding:"28px 16px",zIndex:9999,overflowY:"auto"}}
        onClick={function(){setShowHelp(false);}}>
        <div ref={dlgRef} onClick={function(e){e.stopPropagation();}}
          style={{background:"#fff",borderRadius:14,maxWidth:620,width:"100%",padding:"24px 26px 28px",
            boxShadow:"0 14px 50px rgba(0,0,0,0.3)",
            // The card scrolls itself. Relying on the overlay to scroll left
            // the lower half of the list unreachable on a short window.
            maxHeight:"calc(100vh - 56px)",overflowY:"auto",WebkitOverflowScrolling:"touch"}}>
          <div style={{display:"flex",alignItems:"center",gap:12,marginBottom:4}}>
            <div style={{width:34,color:"#D0B16F",flexShrink:0}}>{AndiSvg(40)}</div>
            <div>
              <div style={{fontSize:19,fontWeight:700,color:"#01236D"}}>Andi can explain any of these</div>
              <div style={{fontSize:13.5,color:"#5A6C7E"}}>The same notes appear beside each question as you go.</div>
            </div>
          </div>

          <div style={hd}>Keeping your work</div>
          <div style={{borderTop:"1px solid #E3E8F0",paddingTop:11,fontSize:13.5,lineHeight:1.62,color:"#29384A"}}>
            <p style={{margin:0}}>Your plan is saved on this device as you type. We never see it and keep no copy, so this browser is the only place it exists.</p>
            <p style={{margin:"8px 0 0"}}>Use <strong>Back up my plan</strong> at the top to download a file you keep yourself, and <strong>Restore my plan</strong> at the bottom to put it back. The Word and Excel downloads are finished documents and cannot be loaded back in.</p>
            <p style={{margin:"8px 0 0"}}><a href="https://b-plandiy.com/resources#storage" target="_blank" rel="noopener" style={{color:"#1B4FA8"}}>How to stop your browser clearing it</a></p>
          </div>

          <div style={hd}>Watch the walkthrough</div>
          <div style={{fontSize:13,color:"#5A6C7E",margin:"0 0 2px"}}>Five short videos, one per step. Jump straight to a question using the list under each one.</div>
          {HELP_VIDEOS.map(function(v){
            var open=vidPick===v.n;
            return (<div key={v.n} style={{borderTop:"1px solid #E3E8F0"}}>
              <button type="button" onClick={function(){setVidPick(open?0:v.n);}}
                style={{width:"100%",textAlign:"left",background:"none",border:"none",padding:"10px 0",
                  cursor:"pointer",fontFamily:"inherit",fontSize:14.5,fontWeight:open?700:500,
                  color:"#01236D",display:"flex",justifyContent:"space-between",gap:10,alignItems:"center"}}>
                <span>Step {v.step} &mdash; {v.name}</span>
                <span style={{display:"flex",gap:10,alignItems:"center"}}>
                  <span style={{fontSize:12.5,color:"#5A6C7E",fontWeight:500}}>{v.dur}</span>
                  <span style={{color:"#D0B16F",fontWeight:700}}>{open?"\u2212":"+"}</span>
                </span>
              </button>
              {open&&(<div style={{padding:"0 0 14px"}}>
                <video ref={helpVideoRef} src={v.src} controls preload="metadata" playsInline
                  onLoadedMetadata={function(e){ if(vidSeek){ e.target.currentTime=vidSeek; setVidSeek(0);
                    var pr=e.target.play(); if(pr&&pr.catch)pr.catch(function(){}); } }}
                  style={{width:"100%",borderRadius:8,background:"#000",display:"block"}}/>
                <div style={{marginTop:9,display:"flex",flexWrap:"wrap",gap:6}}>
                  {v.chapters.map(function(c){
                    return (<button key={c.t} type="button"
                      onClick={function(){ var el=helpVideoRef.current; if(!el)return;
                        el.currentTime=c.t; var pr=el.play(); if(pr&&pr.catch)pr.catch(function(){}); }}
                      style={{fontFamily:"inherit",fontSize:12.5,padding:"5px 9px",borderRadius:5,
                        border:"1px solid #E8D6AC",background:"#FBF6EA",color:"#01236D",cursor:"pointer",
                        textAlign:"left"}}>
                      <span style={{color:"#5A6C7E",marginRight:6}}>{Math.floor(c.t/60)+":"+String(c.t%60).padStart(2,"0")}</span>
                      {c.l}
                    </button>);
                  })}
                </div>
              </div>)}
            </div>);
          })}

          {HELP_GROUPS.map(function(g){
            return (<div key={g.s}>
              <div style={hd}>{g.s}</div>
              {g.ids.map(function(id){
                var h=ANDI[id]; if(!h)return null;
                var open=helpPick===id;
                var name=h.n||h.t;
                return (<div key={id} style={{borderTop:"1px solid #E3E8F0"}}>
                  <button type="button" onClick={function(){setHelpPick(open?"":id);}}
                    style={{width:"100%",textAlign:"left",background:"none",border:"none",padding:"10px 0",
                      cursor:"pointer",fontFamily:"inherit",fontSize:14.5,fontWeight:open?700:500,
                      color:"#01236D",display:"flex",justifyContent:"space-between",gap:10}}>
                    <span>{name}</span>
                    <span style={{color:"#D0B16F",fontWeight:700}}>{open?"\u2212":"+"}</span>
                  </button>
                  {open&&(<div style={{padding:"0 0 12px",fontSize:13.5,lineHeight:1.62,color:"#29384A"}}>
                    {h.p.map(function(t,i){return <p key={i} style={{margin:i?"8px 0 0":0}}>{t}</p>;})}
                    {h.eg&&<p style={{margin:"9px 0 0",fontSize:13,color:"#5A6C7E",borderLeft:"2px solid #D0B16F",paddingLeft:10}}>{h.eg}</p>}
                  </div>)}
                </div>);
              })}
            </div>);
          })}

          <div style={hd}>Still stuck</div>
          <div style={{borderTop:"1px solid #E3E8F0",paddingTop:11,fontSize:13.5,color:"#29384A"}}>
            Email <a href="mailto:support@b-plandiy.com" style={{color:"#1B4FA8"}}>support@b-plandiy.com</a> and a person will answer.
          </div>

          <div style={{borderTop:"1px solid #E3E8F0",marginTop:18,paddingTop:14,textAlign:"right"}}>
            <button type="button" onClick={function(){setShowHelp(false);}}
              style={{fontFamily:"inherit",fontSize:15,fontWeight:700,padding:"10px 22px",borderRadius:6,
                border:"none",background:"#01236D",color:"#fff",cursor:"pointer"}}>Close</button>
          </div>
        </div>
      </div>
    );
  }

  // The marker. A bare figure was too quiet to find - it read as decoration
  // rather than a control, and nobody clicks what does not look clickable.
  // The words are what make it a button; the figure makes it recognisably the
  // same one every time.
  function Andi(id){
    if(!ANDI[id])return null;
    var on=helpOpen===id;
    return (
      <button type="button" aria-expanded={on} aria-label={"What is "+ANDI[id].t+"?"}
        onClick={function(){setHelpOpen(on?"":id);}}
        style={{display:"inline-flex",alignItems:"center",gap:5,verticalAlign:"middle",
          background:on?"#F3E6C6":"#FBF6EA",border:"1px solid "+(on?"#D0B16F":"#E8D6AC"),
          borderRadius:999,padding:"3px 10px 3px 7px",marginLeft:9,cursor:"pointer",
          fontFamily:"inherit",fontSize:11.5,fontWeight:700,color:"#8C6B1F",whiteSpace:"nowrap"}}>
        {AndiSvg(14)}{on?"Hide":"What is this?"}
      </button>
    );
  }

  // The answer, rendered straight after the label it belongs to.
  function AndiSays(id){
    if(helpOpen!==id||!ANDI[id])return null;
    var h=ANDI[id];
    return (
      <div style={{display:"flex",gap:12,alignItems:"flex-start",margin:"9px 0 13px"}}>
        <div style={{flexShrink:0,width:46,color:"#D0B16F",textAlign:"center"}}>
          {AndiSvg(50)}
          <div style={{fontSize:10,fontWeight:700,letterSpacing:"0.06em",marginTop:2}}>Andi</div>
        </div>
        <div style={{flex:1,background:"#fff",border:"1.5px solid #D0B16F",borderRadius:12,
          padding:"12px 15px",fontSize:13.5,lineHeight:1.62,color:"#29384A",
          boxShadow:"0 3px 13px rgba(1,35,109,0.06)"}}>
          {h.p.map(function(txt,i){return <p key={i} style={{margin:i?"8px 0 0":0}}>{txt}</p>;})}
          {h.eg&&<p style={{margin:"9px 0 0",fontSize:13,color:"#5A6C7E",borderLeft:"2px solid #D0B16F",paddingLeft:10}}>{h.eg}</p>}
          <div style={{marginTop:9,display:"flex",gap:14,alignItems:"center",flexWrap:"wrap"}}>
            {HELP_JUMP[id]&&(<button type="button"
              onClick={function(){ openHelpAt(HELP_JUMP[id][0],HELP_JUMP[id][1]); }}
              style={{background:"none",border:"none",padding:0,cursor:"pointer",fontFamily:"inherit",
                fontSize:12.5,fontWeight:700,color:"#1B4FA8",textDecoration:"underline"}}>
              Watch this bit ({Math.floor(HELP_JUMP[id][1]/60)+":"+String(HELP_JUMP[id][1]%60).padStart(2,"0")})
            </button>)}
            <button type="button" onClick={function(){setHelpOpen("");}}
              style={{background:"none",border:"none",padding:0,cursor:"pointer",
                fontFamily:"inherit",fontSize:12.5,color:"#5A6C7E",textDecoration:"underline"}}>Close</button>
          </div>
        </div>
      </div>
    );
  }

  // A finished Word or Excel file looks far more like a saved copy of the
  // work than the backup does - it is prominent, it is the payoff, and it
  // is a format people have used all their working lives. So someone can
  // download one and reasonably conclude they are safe. They are not:
  // importData reads the JSON backup only, and nothing can rebuild the
  // inputs from a finished document.
  function NotABackupNote(){
    var lnk={fontFamily:"inherit",fontSize:12.5,color:"#1B4FA8",background:"none",border:"none",padding:0,cursor:"pointer",textDecoration:"underline"};
    return (
      <div style={{fontSize:12.5,color:"#5A6C7E",lineHeight:1.6,margin:"0 0 14px"}}>
        These are finished documents &mdash; they cannot be loaded back into the app.{" "}
        <button style={lnk} onClick={exportData}>Back up my plan</button>{" "}
        if you want to carry on working on this later.
      </div>
    );
  }

  // No hooks in here: it is called as a function from BackupButtons, which
  // itself renders at three different sites, so a hook would change order.
  function SavedNote(){
    var box={fontSize:12.5,whiteSpace:"nowrap",display:"inline-flex",flexDirection:"column",justifyContent:"center",alignSelf:"center",lineHeight:1.45};
    if(saveBroke)return (<span style={Object.assign({},box,{fontWeight:700,color:"#B14A38"})}>Not saved</span>);
    if(!savedAt)return null;
    var t=savedAt.trim();
    var stale=!lastBackup||(Date.now()-lastBackup)>7*86400000;
    return (
      <span style={box}>
        <span style={{color:"#5A6C7E"}}>{"Saved on this device"+(t?" \u00b7 "+t:"")}</span>
        <span style={{color:stale?"#8C6B1F":"#5A6C7E",fontWeight:stale?700:400}}>{"Last backup: "+backupAge(lastBackup)}</span>
      </span>
    );
  }

  function BackupButtons(){
    var wrap={position:"relative",display:"inline-flex"};
    // Deliberately not shaped like the navy navigation buttons: pill rather than
    // rounded rectangle, tinted rather than solid, with an icon. These act on the
    // customer's data rather than moving them around the app, so they should not
    // look like another place to click through to.
    var btn={fontFamily:"inherit",fontSize:13,fontWeight:700,padding:"9px 15px",borderRadius:999,
      cursor:"pointer",whiteSpace:"nowrap",display:"inline-flex",alignItems:"center",gap:7};
    var save=Object.assign({},btn,{background:"#EAF0F9",border:"1px solid #CFE0F2",color:"#01236D"});
    var ic={flexShrink:0};
    return (<>
      <span className="bpd-tip" style={wrap}>
        <button style={save} onClick={exportData} aria-describedby="bpd-tip-backup"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={ic}><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/></svg>Back up my plan</button>
        <span className="bpd-tip-msg" role="tooltip" id="bpd-tip-backup">Your plan is saved in this browser only, and will be lost if you or your settings clear your browsing data. This downloads a restore file you keep yourself.</span>
      </span>
      {SavedNote()}
    </>);
  }



  // One footer button, two outcomes. They were previously two buttons with
  // near-identical names - "Start a new plan" kept the AI access and "Finish
  // and clear this device" did not - which is a difference nobody could read
  // off a label. Asking here lets each option carry its own consequence.
  function ClearChoice(){
    var dlgRef=useDialog(showClear,function(){setShowClear(false);});
    if(!showClear)return null;
    var opt={fontFamily:"inherit",fontSize:14.5,fontWeight:700,padding:"13px 16px",borderRadius:8,
      cursor:"pointer",textAlign:"left",width:"100%",marginBottom:10,display:"block"};
    return (
      <div className="bpd-overlay" role="dialog" aria-modal="true" aria-label="Clear this plan" style={{position:"fixed",top:0,left:0,right:0,bottom:0,background:"rgba(1,35,109,0.45)",display:"flex",alignItems:"center",justifyContent:"center",padding:16,zIndex:9999}} onClick={function(){setShowClear(false);}}>
        <div ref={dlgRef} style={{background:"#fff",borderRadius:12,maxWidth:520,width:"100%",padding:"24px 26px",boxShadow:"0 10px 40px rgba(0,0,0,0.25)"}} onClick={function(e){e.stopPropagation();}}>
          <div style={{fontSize:18,fontWeight:700,color:"#01236D",marginBottom:8}}>Clear this plan</div>
          <div style={{fontSize:14.5,color:"#29384A",lineHeight:1.6,marginBottom:16}}>Back up your plan first if you want to keep this work &mdash; once it is cleared there is no way to get it back.</div>
          <button style={Object.assign({},opt,{background:"#EAF0F9",border:"1px solid #CFE0F2",color:"#01236D"})} onClick={function(){setShowClear(false);startOver(true);}}>
            Clear the plan, keep my AI access
            <div style={{fontSize:13,fontWeight:400,color:"#5A6C7E",marginTop:4,lineHeight:1.5}}>For starting another plan on your own computer. Your AI stays switched on.</div>
          </button>
          <button style={Object.assign({},opt,{background:"#FDEEEB",border:"1px solid #F2CFC7",color:"#B14A38"})} onClick={function(){setShowClear(false);clearDevice(true);}}>
            Clear everything on this computer
            <div style={{fontSize:13,fontWeight:400,color:"#8C3A2B",marginTop:4,lineHeight:1.5}}>For a shared or public machine. Also signs you out of the AI, so you would enter your email at b-plandiy.com/verify to switch it back on.</div>
          </button>
          <div style={{borderTop:"1px solid #E3E8F0",marginTop:14,paddingTop:12,textAlign:"right"}}>
            <button style={{fontFamily:"inherit",fontSize:14,color:"#5A6C7E",background:"none",border:"none",cursor:"pointer",textDecoration:"underline"}} onClick={function(){setShowClear(false);}}>Cancel</button>
          </div>
        </div>
      </div>
    );
  }

  function AppFooter(){
    // Same pill language as the header buttons, for the same reason: these act
    // on the customer's data rather than moving them around the app. Clear plan
    // sits apart from the other two and keeps the red tint, so the destructive
    // one never reads as a sibling of the two that are safe to press.
    var pill={fontFamily:"inherit",fontSize:13,fontWeight:700,padding:"9px 15px",borderRadius:999,
      cursor:"pointer",whiteSpace:"nowrap",display:"inline-flex",alignItems:"center",gap:7};
    // White on a near-white page put these at the same weight as the form
    // fields above, so the row read as more of the card rather than as
    // controls. Restore takes the same ice fill as Back up my plan in the
    // header - they are a pair - and feedback gets a lighter neutral.
    var quiet=Object.assign({},pill,{background:"#FBF6EA",border:"1px solid #E8D6AC",color:"#7A5E18"});
    var blue=Object.assign({},pill,{background:"#EAF0F9",border:"1px solid #CFE0F2",color:"#01236D"});
    var red=Object.assign({},pill,{background:"#FDEEEB",border:"1px solid #F2CFC7",color:"#B14A38"});
    var ic={flexShrink:0};
    return (
      <div style={{padding:"14px 0 4px",display:"flex",justifyContent:"space-between",alignItems:"center",gap:10,flexWrap:"wrap"}}>
          <button style={blue} onClick={importData}><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={ic}><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12"/></svg>Restore my plan</button>
        <button style={quiet} onClick={function(){setShowFeedback(true);}}><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={ic}><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>Give feedback</button>
        <button style={red} onClick={function(){setShowClear(true);}}><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={ic}><path d="M3 6h18M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/></svg>Clear plan</button>
        <ClearChoice/>
      </div>
    );
  }

  // Shown beside the Word download, where it is relevant.
  function BrandingPanel(){
    var swatches=["01236D","2A9D9F","1F5C5D","B14A38","29384A","5F7183"];
    return (
      <div style={{background:"#FCFCFA",border:"1px solid #E3E8F0",borderLeft:"4px solid #1B4FA8",borderRadius:12,padding:"14px 16px",marginBottom:16}}>
        <div style={{fontSize:11,fontWeight:700,color:"#01236D",textTransform:"uppercase",letterSpacing:"0.07em",marginBottom:8}}>Brand your Word document</div>

        <div style={{display:"flex",gap:14,alignItems:"center",flexWrap:"wrap",marginBottom:12}}>
          {brandLogo
            ? <img src={brandLogo} alt="Your logo" style={{maxWidth:120,maxHeight:60,objectFit:"contain",border:"1px solid #E3E8F0",borderRadius:6,background:"#fff",padding:4}}/>
            : <div style={{width:120,height:60,border:"1px dashed #D0B16F",borderRadius:6,display:"flex",alignItems:"center",justifyContent:"center",fontSize:11,color:"#5A6C7E",textAlign:"center",padding:6}}>No logo yet</div>}
          <div style={{flex:"1 1 220px",minWidth:0}}>
            <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
              <button style={suggestBtn} onClick={function(){
                var picker=document.createElement("input");
                picker.type="file";picker.accept="image/*";
                picker.onchange=function(){ handleLogoFile(picker.files&&picker.files[0]); };
                picker.click();
              }}>{brandLogo?"Change logo":"Add your logo"}</button>
              {!!brandLogo&&(
                <button style={{fontFamily:"inherit",fontSize:13,fontWeight:600,color:"#5A6C7E",background:"none",border:"1px solid #E3E8F0",borderRadius:6,padding:"5px 12px",cursor:"pointer"}}
                  onClick={clearLogo}>Remove</button>
              )}
            </div>
            <div style={{fontSize:11,color:"#5A6C7E",marginTop:6,lineHeight:1.5}}>
              PNG or JPG. It is resized before saving and appears on the cover page.
            </div>
            {!!logoErr&&<div style={{fontSize:13,color:"#B14A38",marginTop:6,lineHeight:1.5}}>{logoErr}</div>}
          </div>
        </div>

        <div style={{opacity:useOwnStyles?0.45:1}}>
          <div style={{fontSize:13,color:"#29384A",marginBottom:6}}>Heading colour</div>
          <div style={{display:"flex",gap:8,alignItems:"center",flexWrap:"wrap"}}>
            {swatches.map(function(hx){
              var on=brandHex().toUpperCase()===hx;
              return <button key={hx} title={"#"+hx} disabled={useOwnStyles}
                onClick={function(){fdRef.current.brandColour=hx;setBrandColour(hx);saveToStorage();}}
                style={{width:26,height:26,borderRadius:"50%",background:"#"+hx,cursor:useOwnStyles?"not-allowed":"pointer",
                  border:on?"3px solid #D0B16F":"1px solid #E3E8F0",padding:0}}/>;
            })}
            <input type="color" disabled={useOwnStyles} value={"#"+brandHex()}
              onChange={function(e){var hx=e.target.value.replace("#","").toUpperCase();fdRef.current.brandColour=hx;setBrandColour(hx);saveToStorage();}}
              style={{width:34,height:30,border:"1px solid #E3E8F0",borderRadius:6,background:"#fff",cursor:useOwnStyles?"not-allowed":"pointer",padding:2}}/>
            {brandHex()!=="01236d"&&!useOwnStyles&&(
              <button style={{fontFamily:"inherit",fontSize:13,color:"#5A6C7E",background:"none",border:"1px solid #E3E8F0",borderRadius:6,padding:"5px 10px",cursor:"pointer"}}
                onClick={function(){fdRef.current.brandColour="";setBrandColour("");saveToStorage();}}>Reset</button>
            )}
          </div>
        </div>

        <div style={{marginTop:12,paddingTop:12,borderTop:"1px solid #E3E8F0"}}>
          <div style={{display:"flex",alignItems:"flex-start",gap:9}}>
            <input type="checkbox" id="ownStyles" checked={useOwnStyles} style={{width:16,height:16,cursor:"pointer",accentColor:GREEN,flexShrink:0,marginTop:2}}
              onChange={function(e){var v=e.target.checked;setUseOwnStyles(v);fdRef.current.brandOwnStyles=v?"1":"";saveToStorage();}}/>
            <label htmlFor="ownStyles" style={{fontSize:13,color:"#29384A",cursor:"pointer",lineHeight:1.5}}>
              I will apply my own Word template
              <div style={{fontSize:13,color:"#5A6C7E",marginTop:3}}>
                Leaves the text unformatted so it uses Word&rsquo;s Heading 1 and Heading 2 styles. Open the file in Word and pick your template or a Style Set from the <strong>Design</strong> tab, and the whole document takes on your branding. Your logo is still included.
              </div>
            </label>
          </div>
        </div>
      </div>
    );
  }


  // One expense row. Depreciation and interest need the same row as every
  // other category but are asked as their own question, so the markup is
  // a function rather than an inline map callback.
  // Most expenses are the same figure every month, so five "Enter monthly
  // amounts" checkboxes were five controls nobody needed. One for the
  // section turns them on. Unset means work it out from the plan, so anyone
  // who already had a monthly grid open still sees their controls.
  function expVaryOn(){
    var v=fdRef.current.expVary;
    if(v==="1")return true;
    if(v==="0")return false;
    return expCats.some(function(c){return gridChecks[c.id];});
  }
  function setExpVary(on){
    fdRef.current.expVary=on?"1":"0";
    saveToStorage();
    setAvgSalesVer(function(v){return v+1;});
  }
  function ExpVaryToggle(){
    return (
      <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:10}}>
        <input type="checkbox" id="chkExpVary" checked={expVaryOn()}
          onChange={function(e){setExpVary(e.target.checked);}}
          style={{width:16,height:16,cursor:"pointer",accentColor:GREEN,flexShrink:0}}/>
        <label htmlFor="chkExpVary" style={{fontSize:13,color:"#29384A",cursor:"pointer",lineHeight:1.45}}>
          Some of these change month to month
        </label>
      </div>
    );
  }
  // What the worked-out figure is actually standing on. Two things feed each
  // of these now - what the business already owns or owes, and what the
  // funding in step 1 buys or borrows - so clearing one of them and seeing a
  // figure remain is otherwise a mystery.
  function autoBasis(kind){
    var f=fdRef.current;
    var tot=seriesTotal(oneOffSeries(f.needCapital));
    var src=String(f.capSource||"own");
    var fromCap=kind==="depreciation"
      ? seriesTotal(oneOffSeries(f.capOnAssets))
      : (src==="loan"?tot:(src==="part"?seriesTotal(oneOffSeries(f.capLoan)):0));
    var already=kind==="depreciation"?needOneOff(f.openAssets):needOneOff(f.openLoan);
    var what=kind==="depreciation"?"own":"owe";
    if(!already&&!fromCap)return "Nothing to work it out on yet";
    if(already&&fromCap)return "On the "+fmt(already)+" you already "+what+" and the "+fmt(fromCap)+" from your funding";
    if(fromCap)return "On the "+fmt(fromCap)+" from your funding in step 1";
    return "Worked out from what you "+what;
  }

  function ExpRow(c){ return (<div key={c.id} style={{marginBottom:10}}>
              <div style={{fontSize:13,color:"#29384A",marginBottom:4,fontWeight:500}}>{c.l}</div>
              {c.id==="xDepn"&&(
                <div style={{fontSize:12.5,color:"#5A6C7E",marginBottom:5,lineHeight:1.5}}>
                  Writing down what you own over its useful life. It reduces your profit but never leaves your
                  bank account, so it changes the profit statement and not the cashflow. A rough monthly figure
                  is what the assets cost, divided by the years you expect to use them, divided by twelve &mdash;
                  $30,000 of gear over five years is $500 a month. Your accountant will use IRD&rsquo;s rates for the
                  tax return; this is for the plan.
                </div>
              )}
              {c.id==="xInterest"&&(
                <div style={{fontSize:12.5,color:"#5A6C7E",marginBottom:5,lineHeight:1.5}}>
                  The interest part of your loan repayments. It reduces your profit, but it does not come out of
                  your bank again &mdash; the whole repayment already leaves through Loan transactions under Loans, Assets and Other.
                </div>
              )}
              {c.id==="xInterest"&&(
                <div style={{background:"#FCFCFA",border:"1px solid #E3E8F0",borderRadius:10,padding:"10px 12px",marginBottom:8}}>
                  <div style={{display:"flex",alignItems:"flex-start",gap:9}}>
                    <input type="checkbox" id="chkIntAuto" style={{width:16,height:16,cursor:"pointer",accentColor:GREEN,flexShrink:0,marginTop:2}}
                      checked={String(fdRef.current.intAuto||"")==="1"}
                      onChange={function(e){
                        fdRef.current.intAuto=e.target.checked?"1":"";
                        saveToStorage();refreshLive();
                        setAvgSalesVer(function(v){return v+1;});
                      }}/>
                    <label htmlFor="chkIntAuto" style={{fontSize:13,color:"#29384A",cursor:"pointer",lineHeight:1.5}}>
                      Work it out for me &mdash; from what you owe and your rate, following the repayments you
                      enter in Other transactions.
                    </label>
                  </div>
                  {String(fdRef.current.intAuto||"")==="1"&&(
                    <div style={{marginTop:9,display:"flex",gap:10,alignItems:"center",flexWrap:"wrap"}}>
                      <span style={{fontSize:13,color:"#29384A"}}>Owing now</span>
                      <input key={"openLoan-"+avgSalesVer} style={Object.assign({},inp,{width:116})} defaultValue={fdRef.current.openLoan||""} placeholder="50,000"
                        onChange={function(e){fdRef.current.openLoan=e.target.value;saveToStorage();refreshLive();}}/>
                      <span style={{fontSize:13,color:"#29384A"}}>at</span>
                      <input style={Object.assign({},inp,{width:86})} defaultValue={fdRef.current.loanRate||""} placeholder="8"
                        onChange={function(e){fdRef.current.loanRate=e.target.value;saveToStorage();refreshLive();}}/>
                      <span style={{fontSize:13,color:"#29384A"}}>% a year</span>
                      <span style={{fontSize:12,color:"#5A6C7E",flex:"1 1 200px",lineHeight:1.45}}>
                        Interest is worked out on what is still owed, so it falls as the loan is repaid.
                      </span>
                    </div>
                  )}
                  {String(fdRef.current.intAuto||"")==="1"&&(function(){
                    var bal=needOneOff(fdRef.current.openLoan);
                    if(!bal)return null;
                    var repaid=(liveRows||[]).reduce(function(a,r){
                      return a+Math.min(0,(r.txDetail&&r.txDetail.txLoan)||0);},0);
                    if(repaid<0)return null;
                    return (
                      <div style={{marginTop:8,background:"#FBF4E6",border:"1px solid #E8D6AC",borderRadius:6,
                        padding:"8px 11px",fontSize:12.5,color:"#7A5E18",lineHeight:1.5}}>
                        Nothing is repaying this loan, so the {fmt(bal)} and the interest on it stay flat all year.
                        If you are making repayments, enter them under <strong>Loans, Assets and Other</strong> as a
                        negative amount &mdash; the repayment covers the interest first, and the rest comes off what you owe.
                      </div>
                    );
                  })()}
                </div>
              )}
              {c.id==="xDepn"&&(
                <div style={{background:"#FCFCFA",border:"1px solid #E3E8F0",borderRadius:10,padding:"10px 12px",marginBottom:8}}>
                  <div style={{display:"flex",alignItems:"flex-start",gap:9}}>
                    <input type="checkbox" id="chkDepnAuto" style={{width:16,height:16,cursor:"pointer",accentColor:GREEN,flexShrink:0,marginTop:2}}
                      checked={String(fdRef.current.depnAuto||"")==="1"}
                      onChange={function(e){
                        fdRef.current.depnAuto=e.target.checked?"1":"";
                        saveToStorage();refreshLive();
                        setAvgSalesVer(function(v){return v+1;});
                      }}/>
                    <label htmlFor="chkDepnAuto" style={{fontSize:13,color:"#29384A",cursor:"pointer",lineHeight:1.5}}>
                      Work it out for me &mdash; straight line on what you own, following anything you buy or sell
                      in Other transactions.
                    </label>
                  </div>
                  {String(fdRef.current.depnAuto||"")==="1"&&(
                    <div style={{marginTop:9,display:"flex",gap:10,alignItems:"center",flexWrap:"wrap"}}>
                      <span style={{fontSize:13,color:"#29384A"}}>Write off</span>
                      <input style={Object.assign({},inp,{width:92})} defaultValue={fdRef.current.depnRate||""} placeholder="20"
                        onChange={function(e){fdRef.current.depnRate=e.target.value;saveToStorage();refreshLive();}}/>
                      <span style={{fontSize:13,color:"#29384A"}}>% of their value a year</span>
                      <span style={{fontSize:12,color:"#5A6C7E",flex:"1 1 200px",lineHeight:1.45}}>
                        20% is five years, 10% is ten. Your accountant will use IRD&rsquo;s rate per asset at tax time.
                      </span>
                    </div>
                  )}
                </div>
              )}
              {(expVaryOn()||gridChecks[c.id])&&(
              <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:4}}><input type="checkbox" id={"chk_"+c.id} checked={!!gridChecks[c.id]} onChange={function(){toggleGrid(c.id);}} style={{width:14,height:14,cursor:"pointer",accentColor:GREEN}}/><label htmlFor={"chk_"+c.id} style={{fontSize:13,color:"#29384A",cursor:"pointer"}}>Enter monthly amounts</label></div>
              )}
              {c.id==="xInterest"&&String(fdRef.current.intAuto||"")==="1"
                ? (<div style={Object.assign({},inp,{background:"#FCFCFA",color:"#5A6C7E",display:"flex",alignItems:"center",justifyContent:"space-between",gap:12})}>
                    <span style={{fontSize:13}}>{autoBasis("interest")}</span>
                    <span style={{fontSize:13,fontWeight:600,fontVariantNumeric:"tabular-nums",flexShrink:0}}>
                      {fmt(liveRows.reduce(function(s,r){return s+(r.interestNonCash||0);},0))} a year
                    </span>
                  </div>)
                : c.id==="xDepn"&&String(fdRef.current.depnAuto||"")==="1"
                ? (<div style={Object.assign({},inp,{background:"#FCFCFA",color:"#5A6C7E",display:"flex",alignItems:"center",justifyContent:"space-between",gap:12})}>
                    <span style={{fontSize:13}}>{autoBasis("depreciation")}</span>
                    <span style={{fontSize:13,fontWeight:600,fontVariantNumeric:"tabular-nums",flexShrink:0}}>
                      {fmt(liveRows.reduce(function(s,r){return s+(r.depreciation||0);},0))} a year
                    </span>
                  </div>)
                : gridChecks[c.id]?<MonthGrid key={c.id+"-grid-"+avgSalesVer} keyPrefix={c.id+"M"} storeKey={c.id} fdRef={fdRef} onUpdate={function(){saveToStorage();refreshLive();}} GREEN={GREEN} inp={inp} btnSm={btnSm}/>:<input key={c.id+"-"+avgSalesVer} style={inp} defaultValue={fdRef.current[c.id]||""} placeholder={c.ph||"e.g. 200"} onChange={function(e){fdRef.current[c.id]=e.target.value;if(e.target.value)revealExp(c.id);saveToStorage();refreshLive();}}/>}
                {AnnualTotal({value:sumLive(function(r){return r.expDetail&&r.expDetail[c.id];})})}
                {PEOPLE_CATS[c.id]?PeopleCostHelper(c.id):null}
            </div>); }
  var stepDefs=[
    {label:"Step 1 of 5 - Business Details",title:"Tell us about your business",desc:"Let's start with the fundamentals.",
      render:function(){return (<>
          {sw("basics")&&(<>
          <div style={f2row}>
            <div style={f2col}>
              <div style={{fontSize:13,fontWeight:500,color:"#01236D",marginBottom:4,display:"block"}}>Business name</div>
              {R("bizName","e.g. Flowly Ltd")}
            </div>
            <div style={f2col}>
              <div style={{fontSize:13,fontWeight:500,color:"#01236D",marginBottom:4,display:"block"}}>Location(s)</div>
              {R("locations","e.g. Auckland CBD, online nationwide")}
            </div>
          </div>
          <div style={f2row}>
            <div style={f2col}>
              <div style={{fontSize:13,fontWeight:500,color:"#01236D",marginBottom:4,display:"block"}}>Type of business</div>
              {RS("bizType",["Company (Ltd)","Sole Trader","Partnership","Trust","Other"])}
            </div>
            <div style={f2col}>
              <div style={{fontSize:13,fontWeight:500,color:"#01236D",marginBottom:4,display:"block"}}>Industry / sector</div>
              {R("industry","e.g. SaaS, hospitality, retail")}
            </div>
          </div>
          <div style={f2row}>
            <div style={f2col}>
              <div style={{fontSize:13,fontWeight:500,color:"#01236D",marginBottom:4,display:"block"}}>Date established</div>
              <div style={{display:"flex",gap:8}}>
                <select style={{...sel,flex:1,minWidth:0}} value={(bizDate||"").split("-")[1]||""} onChange={function(e){var parts=(bizDate||"----").split("-");parts[1]=e.target.value;var v=(parts[0]||String(new Date().getFullYear()))+"-"+parts[1]+"-01";fdRef.current.bizDate=v;setBizDate(v);saveToStorage();}}>
                  <option value="">Month</option>
                  {["01","02","03","04","05","06","07","08","09","10","11","12"].map(function(m,i){return <option key={m} value={m}>{["January","February","March","April","May","June","July","August","September","October","November","December"][i]}</option>;})}
                </select>
                <select style={{...sel,flex:1,minWidth:0}} value={(bizDate||"").split("-")[0]||""} onChange={function(e){var parts=(bizDate||"----").split("-");parts[0]=e.target.value;var v=parts[0]+"-"+(parts[1]||"01")+"-01";fdRef.current.bizDate=v;setBizDate(v);saveToStorage();}}>
                  <option value="">Year</option>
                  {Array.from({length:50},function(_,i){var y=new Date().getFullYear()-i;return <option key={y} value={String(y)}>{y}</option>;})}
                </select>
              </div>
            </div>
            <div style={f2col}>
              <div style={{fontSize:13,fontWeight:500,color:"#01236D",marginBottom:4,display:"block"}}>Current stage</div>
              {RS("stage",["Great idea (thinking about going into business)","Early stage (business started and getting traction)","Established business (been in business awhile)"])}
            </div>
          </div>
          </>)}
          {sw("contact")&&(<>
          <div style={{fontSize:13,fontWeight:500,color:"#01236D",marginBottom:4,display:"block"}}>Main contact</div>
          <div style={{display:"flex",gap:10,flexWrap:"wrap",marginBottom:14}}>
            {contactCh.map(function(c){
              return (<div key={c.id} style={{flex:"1 1 210px",minWidth:0,display:"flex",gap:8}}>
                <div style={{width:50,alignSelf:"stretch",borderRadius:6,display:"flex",alignItems:"center",justifyContent:"center",fontSize:11,flexShrink:0,background:"#FCFCFA",color:"#5A6C7E"}}>{c.label}</div>
                <input style={Object.assign({},inp,{flex:1,minWidth:0})} defaultValue={fdRef.current[c.id]||""} placeholder={c.ph} onChange={function(e){fdRef.current[c.id]=e.target.value;saveToStorage();}}/>
              </div>);
            })}
          </div>
          </>)}
          {sw("history")&&(<>
          <div style={{fontSize:13,fontWeight:500,color:"#01236D",marginBottom:4,display:"block"}}>Business history / origin</div>
          {RT("history","e.g. I had been doing this for ten years for someone else and wanted to do it properly...",3)}
          <div style={{marginBottom:14}}/>
          <div style={{fontSize:13,fontWeight:500,color:"#01236D",marginBottom:4,display:"block"}}>What is the problem solved or gap in the market?{Andi("problemGap")}</div>
          {AndiSays("problemGap")}
          {RT("problem","e.g. I spotted a gap in the market when...",3,"What is the problem solved or gap in the market?")}
          <div style={{marginBottom:14}}/>
          </>)}
          {sw("position")&&(<>
          {/* The same four blanks the first-run intake uses, so someone who
              skipped the intake meets the field in the form it was designed
              for rather than as a blank box asking for a composed sentence.
              The statement itself stays below, editable: fill the blanks and
              it writes itself, or ignore them and write your own. */}
          <div style={{fontSize:13,fontWeight:500,color:"#01236D",marginBottom:4,display:"block"}}>Position Statement{Andi("positionStatement")}</div>
          {AndiSays("positionStatement")}
          <span style={{fontSize:13,color:"#29384A",marginBottom:8,display:"block"}}>Four short phrases, a few words each, and the statement writes itself. Most of the AI suggestions later are built from it.</span>
          {POS_ROWS.map(function(r){
            return (<div key={r.k} style={{display:"flex",alignItems:"center",gap:10,marginBottom:9,flexWrap:"wrap"}}>
              <span style={{fontSize:14,color:"#5A6C7E",minWidth:76,flexShrink:0,textAlign:"right"}}>{r.lead}</span>
              <input style={Object.assign({},inp,{flex:"1 1 200px",minWidth:0})} placeholder={r.ph}
                aria-label={"Position statement: "+r.lead}
                defaultValue={fdRef.current[r.k]||""}
                onChange={function(e){
                  fdRef.current[r.k]=e.target.value;
                  // writePosition saves only when it writes, which it cannot
                  // do until both the "For" and the "is a" blanks are filled.
                  // Without this the other blanks were lost on reload.
                  writePosition();
                  saveToStorage();
                  // Re-render either way: to show the finished sentence when
                  // one was written, and to show why not when it was not.
                  setVoiceVer(function(v){var n=Object.assign({},v);n.position=(n.position||0)+1;return n;});
                }}/>
            </div>);
          })}
          {positionBlanksNeeded().length>0&&(
            <div style={{background:"#FBF4E6",border:"1px solid #E8D6AC",borderRadius:8,
              padding:"10px 12px",marginBottom:10,fontSize:13,color:"#7A5E18",lineHeight:1.5}}>
              Fill in {positionBlanksNeeded().map(function(w){return "\u201c"+w+"\u201d";}).join(" and ")} and
              the statement writes itself below. It needs both of those to make a sentence that reads properly.
            </div>
          )}
          {positionHeldByUser()&&(
            <div style={{display:"flex",gap:10,alignItems:"flex-start",flexWrap:"wrap",
              background:"#FBF4E6",border:"1px solid #E8D6AC",borderRadius:8,
              padding:"10px 12px",marginBottom:10}}>
              <span style={{fontSize:13,color:"#7A5E18",flex:"1 1 260px",lineHeight:1.5}}>
                Your own wording is being kept, so the blanks above are not rewriting the statement below.
              </span>
              <button style={{fontFamily:"inherit",fontSize:13,fontWeight:600,padding:"6px 12px",
                borderRadius:6,border:"1px solid #E8D6AC",background:"#fff",color:"#01236D",
                cursor:"pointer",flexShrink:0}}
                onClick={releasePositionToBlanks}>Write it from the blanks</button>
            </div>
          )}
          {RT("position","e.g. For sole traders who need accurate financials, Flowly is accounting software that will take the complexity out of keeping your accounts up to date.",3)}
          <div style={{marginBottom:14}}/>
          </>)}
          {/* Same guard as Main contact above: the blocks between them are
              hidden in guided mode, so the two show as one question. */}
          {sw("contact")&&(<>
          <div style={{fontSize:13,fontWeight:500,color:"#01236D",marginBottom:4,display:"block"}}>Business team</div>
          {RT("team","e.g. 2 full-time founders, 1 part-time developer...",2)}
          <div style={{marginBottom:14}}/>
          </>)}
          {sw("online")&&(<>
          <div style={{fontSize:13,fontWeight:500,color:"#01236D",marginBottom:4,display:"block"}}>Online presence</div>
          {(function(){
            // Badge is 44px so the longest label ("Other") fits without
            // overflowing; a uniform width keeps every input left-aligned.
            function onlineRow(c){
              return (<div key={c.id} style={{display:"flex",gap:8,marginBottom:6}}>
                <div style={{width:44,alignSelf:"stretch",borderRadius:6,display:"flex",alignItems:"center",justifyContent:"center",fontSize:11,fontWeight:700,flexShrink:0,background:"#FCFCFA",color:"#5A6C7E"}}>{c.label}</div>
                <input style={Object.assign({},inp,{flex:1,minWidth:0})} defaultValue={fdRef.current[c.id]||""} placeholder={c.ph} onChange={function(e){fdRef.current[c.id]=e.target.value;saveToStorage();}}/>
              </div>);
            }
            return (<div style={f2row}>
              <div style={f2col}>{onlineCh.slice(0,3).map(onlineRow)}</div>
              <div style={f2col}>{onlineCh.slice(3).map(onlineRow)}</div>
            </div>);
          })()}
          </>)}
          {sw("ip")&&(<>
          <fieldset style={{border:"none",padding:0,margin:0}}>
          <legend style={{fontSize:13,fontWeight:500,color:"#01236D",marginBottom:4,padding:0}}>Legal obligations</legend>
          <div style={{display:"flex",gap:10,flexWrap:"wrap",marginBottom:14}}>
            {legalOpts.map(function(o){
              var on=legalStatus===o.v;
              var _ls={flex:"1 1 260px",minWidth:0,display:"flex",alignItems:"flex-start",gap:10,padding:"12px 12px",minHeight:44,
                border:"1px solid "+(on?o.color:"#9AA8BC"),borderRadius:6,cursor:"pointer",background:on?o.bg:"#fff"};
              return (<label key={o.v} style={_ls}>
                <input type="radio" name="legalStatus" value={o.v} checked={on}
                  onChange={function(){setLegalAndSave(o.v);}}
                  style={{width:17,height:17,flexShrink:0,marginTop:1,accentColor:o.color,cursor:"pointer"}}/>
                <span><span style={{fontSize:15,lineHeight:1.35,color:"#29384A",display:"block"}}>{o.l}</span><span style={{fontSize:13,color:"#5A6C7E",marginTop:2,display:"block"}}>{o.s}</span></span>
              </label>);})}
          </div>
          </fieldset>
          <div style={{marginBottom:14}}/>
          {/* Moved here from Step 2. Whether a business owns a trademark or
              patent is a fact only its owner knows - no AI can suggest it - so
              it belongs with the other facts, next to Legal obligations. It is
              also read by the competitive-advantage prompt in Step 2, which
              used to sit ABOVE this field: pressing that Suggest button while
              filling the form top to bottom always sent "none stated". */}
          <div style={{fontSize:13,fontWeight:500,color:"#01236D",marginBottom:4,display:"block"}}>What Intellectual Property does your business have?{Andi("ip")}</div>
          {AndiSays("ip")}
          {RT("ip","e.g. Registered trademark, proprietary software. Or: none.",2)}
          <div style={{marginBottom:14}}/>
          </>)}
          {sw("extra1")&&(<>
          <div style={{fontSize:13,fontWeight:500,color:"#01236D",marginBottom:4,display:"block"}}>Anything else?</div>
          <textarea rows={1} ref={growRef} onInput={growOn} key="extra1" style={ta(2)} defaultValue={fdRef.current["extra1"]||""} placeholder="Optional..." onChange={function(e){fdRef.current["extra1"]=e.target.value;saveToStorage();}}/>
          </>)}
        </>
      );}},
    {label:"Step 2 of 5 - Market & Customers",title:"Tell us about your customers, market and competitors",desc:"Providing facts and figures is important.",
      render:function(){return (<>
          {sw("current")&&(<>
          {/* Above the target-customer question on purpose: its Suggest prompt
              reads this answer, so asking for it afterwards meant the button always
              ran with "none stated". */}
          <div style={{fontSize:13,fontWeight:500,color:"#01236D",marginBottom:4,display:"block"}}>Does the business have any current customers/market share?</div>
          {RT("currentCust","e.g. 45 paying customers, approx 2% of local market...",2)}
          <div style={{marginBottom:14}}/>
          </>)}
          {sw("target")&&(<>
          <div style={{fontSize:13,fontWeight:500,color:"#01236D",marginBottom:4,display:"block"}}>Who is the target customer/market?{Andi("targetCustomer")}</div>
          {AndiSays("targetCustomer")}
          <div style={{display:"flex",alignItems:"center",gap:0}}><button style={tcLoading?suggestBtnBusy:suggestBtn} onClick={function(){suggestTargetCust();}} disabled={tcLoading}>{tcLoading?busyLabel("Working on it\u2026"):"Suggest with AI"}</button>{ReviseButtons({id:"tc",has:!!(fdRef.current.targetCust||"").trim(),loading:tcLoading,run:suggestTargetCust})}{FreeTag()}<span style={{fontSize:11,color:"#29384A",marginLeft:8,fontStyle:"italic"}}>Remember to fact check AI suggestions and add any other relevant information.</span></div>
          <div key={"tc-"+tcVersion} style={{marginTop:8}}>
            <textarea rows={1} ref={growRef} onInput={growOn} style={ta(3)} defaultValue={fdRef.current.targetCust||""} placeholder="e.g. Small business owners aged 30-50..." onChange={function(e){fdRef.current.targetCust=e.target.value;saveToStorage();}}/>
          </div>
          <div style={{marginBottom:14}}/>
          </>)}
          {sw("market")&&(<>
          <div style={{fontSize:13,fontWeight:500,color:"#01236D",marginBottom:4,display:"block"}}>What is the target market opportunity (estimated)?{Andi("marketOpportunity")}</div>
          {AndiSays("marketOpportunity")}
          <div style={{display:"flex",alignItems:"center",gap:0}}><button style={msLoading?suggestBtnBusy:suggestBtn} onClick={function(){suggestMarketSize();}} disabled={msLoading}>{msLoading?busyLabel("Working on it\u2026"):"Suggest with AI"}</button>{ReviseButtons({id:"ms",has:!!(fdRef.current.marketSize||"").trim(),loading:msLoading,run:suggestMarketSize})}{FreeTag()}<span style={{fontSize:11,color:"#29384A",marginLeft:8,fontStyle:"italic"}}>Remember to fact check AI suggestions and add any other relevant information.</span></div>
          <div key={"ms-"+msVersion} style={{marginTop:8}}>
            <textarea rows={1} ref={growRef} onInput={growOn} style={ta(3)} defaultValue={fdRef.current.marketSize||""} placeholder="e.g. SME accounting software, roughly $120M a year in our region..." onChange={function(e){fdRef.current.marketSize=e.target.value;saveToStorage();}}/>
          </div>
          <div style={{marginBottom:14}}/>
          </>)}
          {sw("competitors")&&(<>
          <div style={{fontSize:13,fontWeight:500,color:"#01236D",marginBottom:4,display:"block"}}>Who are the main competitors to your business and how does your business differ from them?{Andi("competitors")}</div>
          {AndiSays("competitors")}
          <div style={{display:"flex",alignItems:"center",gap:0}}><button style={compLoading?suggestBtnBusy:suggestBtn} onClick={function(){suggestCompetitors();}} disabled={compLoading}>{compLoading?busyLabel("Working on it\u2026"):"Suggest with AI"}</button>{ReviseButtons({id:"comp",has:!!(fdRef.current.competitors||"").trim(),loading:compLoading,run:suggestCompetitors})}<span style={{fontSize:11,color:"#29384A",marginLeft:8,fontStyle:"italic"}}>Remember to fact check AI suggestions and add any other relevant information.</span></div>
          <div key={"comp-"+compVersion} style={{marginTop:8}}>
            <textarea rows={1} ref={growRef} onInput={growOn} style={ta(3)} defaultValue={fdRef.current.competitors||""} placeholder="e.g. Xero (market leader, feature-rich but expensive)..." onChange={function(e){fdRef.current.competitors=e.target.value;saveToStorage();}}/>
          </div>
          <div style={{marginBottom:14}}/>
          </>)}
          {sw("compsw")&&(<>
          <div style={{fontSize:13,fontWeight:500,color:"#01236D",marginBottom:4,display:"block"}}>What are the strengths and weaknesses of the main competitors to your business?</div>
          <div style={{display:"flex",alignItems:"center",gap:0}}><button style={cswLoading?suggestBtnBusy:suggestBtn} onClick={function(){suggestCompSW();}} disabled={cswLoading}>{cswLoading?busyLabel("Working on it\u2026"):"Suggest with AI"}</button>{ReviseButtons({id:"csw",has:!!(fdRef.current.compStrWeakness||"").trim(),loading:cswLoading,run:suggestCompSW})}<span style={{fontSize:11,color:"#29384A",marginLeft:8,fontStyle:"italic"}}>Remember to fact check AI suggestions and add any other relevant information.</span></div>
          <div key={"csw-"+compSwVersion} style={{marginTop:8}}>
            <textarea rows={1} ref={growRef} onInput={growOn} style={ta(3)} defaultValue={fdRef.current.compStrWeakness||""} placeholder="e.g. Xero: strengths - brand, integrations. Weaknesses - price..." onChange={function(e){fdRef.current.compStrWeakness=e.target.value;saveToStorage();}}/>
          </div>
          <div style={{marginBottom:14}}/>
          </>)}
          {sw("advantage")&&(<>
          <div style={{fontSize:13,fontWeight:500,color:"#01236D",marginBottom:4,display:"block"}}>What is the competitive advantage or unique selling point of your business compared to your competitors?{Andi("competitiveAdvantage")}</div>
          {AndiSays("competitiveAdvantage")}
          <div style={{display:"flex",alignItems:"center",gap:0}}><button style={advLoading?suggestBtnBusy:suggestBtn} onClick={function(){suggestAdvantage();}} disabled={advLoading}>{advLoading?busyLabel("Working on it\u2026"):"Suggest with AI"}</button>{ReviseButtons({id:"adv",has:!!(fdRef.current.advantage||"").trim(),loading:advLoading,run:suggestAdvantage})}<span style={{fontSize:11,color:"#29384A",marginLeft:8,fontStyle:"italic"}}>Remember to fact check AI suggestions and add any other relevant information.</span></div>
          <div key={"adv-"+advVersion} style={{marginTop:8}}>
            <textarea rows={1} ref={growRef} onInput={growOn} style={ta(2)} defaultValue={fdRef.current.advantage||""} placeholder="What makes you better or different?" onChange={function(e){fdRef.current.advantage=e.target.value;saveToStorage();}}/>
          </div>
          <div style={{marginBottom:14}}/>
          </>)}
          {sw("extra3")&&(<>
          <div style={{fontSize:13,fontWeight:500,color:"#01236D",marginBottom:4,display:"block"}}>Anything else?</div>
          <textarea rows={1} ref={growRef} onInput={growOn} key="extra3" style={ta(2)} defaultValue={fdRef.current["extra3"]||""} placeholder="Optional..." onChange={function(e){fdRef.current["extra3"]=e.target.value;saveToStorage();}}/>
          </>)}
        </>
      );}},
    {label:"Step 3 of 5 - Vision & Strategy",title:"Tell us how you see the future of your business",desc:"What does success look like?",
      render:function(){return (<>
          {sw("swot")&&(<>
          <div style={{fontSize:13,fontWeight:500,color:"#01236D",marginBottom:4,display:"block"}}>SWOT Analysis{Andi("swot")}</div>
          {AndiSays("swot")}
          <div style={{display:"flex",alignItems:"center",gap:0}}><button style={goalLoading?suggestBtnBusy:suggestBtn} onClick={function(){suggestSWOT();}} disabled={!!goalLoading}>{goalLoading?busyLabel("Working on it\u2026"):"Suggest with AI"}</button>{ReviseButtons({id:"swot",has:!!((fdRef.current.swotS||"")+(fdRef.current.swotW||"")).trim(),loading:!!goalLoading,run:suggestSWOT})}<span style={{fontSize:11,color:"#29384A",marginLeft:8,fontStyle:"italic"}}>Remember to fact check AI suggestions and add any other Strengths, Weaknesses, Opportunities, Threats the business has.</span></div>
          <div key={"swot-"+swotVersion} style={{display:"flex",flexDirection:"column",gap:10,marginTop:10}}>
            {[{id:"swotS",l:"Strengths",h:"What your business does well",ph:"e.g. Strong technical team, first-mover advantage..."},{id:"swotW",l:"Weaknesses",h:"What your business could do better",ph:"e.g. Limited marketing budget..."},{id:"swotO",l:"Opportunities",h:"The possibilities available",ph:"e.g. Growing market, underserved segment..."},{id:"swotT",l:"Threats",h:"The risks to your business",ph:"e.g. Well-funded competitors..."}].map(function(x){return (<div key={x.id}><label style={{fontSize:13,fontWeight:500,color:"#01236D",marginBottom:3,display:"block"}}>{x.l}</label><span style={{fontSize:13,color:"#29384A",marginBottom:5,display:"block"}}>{x.h}</span><textarea rows={1} ref={growRef} onInput={growOn} style={ta(2)} defaultValue={fdRef.current[x.id]||""} placeholder={x.ph} onChange={function(e){fdRef.current[x.id]=e.target.value;saveToStorage();}}/></div>);})}
          </div>
          <div style={{marginBottom:14}}/>
          </>)}
          {sw("vision")&&(<>
          <div style={{fontSize:13,fontWeight:500,color:"#01236D",marginBottom:4,display:"block"}}>Vision{Andi("vision")}</div>
          {AndiSays("vision")}
          <span style={{fontSize:13,color:"#29384A",marginBottom:5,display:"block"}}>By (year) be the (ambition) for (who)</span>
          <div style={{display:"flex",alignItems:"center",gap:0}}><button style={visLoading?suggestBtnBusy:suggestBtn} onClick={function(){suggestVision();}} disabled={visLoading}>{visLoading?busyLabel("Working on it…"):"Suggest with AI"}</button>{ReviseButtons({id:"vis",has:!!(fdRef.current.vision||"").trim(),loading:visLoading,run:suggestVision})}<span style={{fontSize:11,color:"#29384A",marginLeft:8,fontStyle:"italic"}}>Remember to fact check AI suggestions and change anything that is not the ambition you have for your business.</span></div>
          <div key={"vis-"+visVersion} style={{marginTop:8}}>
            <textarea rows={1} ref={growRef} onInput={growOn} style={ta(3)} defaultValue={fdRef.current.vision||""} placeholder="e.g. By 2027, to be the go-to invoicing tool for 10,000 sole traders..." onChange={function(e){fdRef.current.vision=e.target.value;saveToStorage();}}/>
          </div>
          <div style={{marginBottom:14}}/>
          </>)}
          {sw("pos3")&&(<>
          <div style={{fontSize:13,fontWeight:500,color:"#01236D",marginBottom:4,display:"block"}}>Position Statement{Andi("positionStatement")}</div>
          {AndiSays("positionStatement")}
          <div style={{fontSize:13,color:"#5A6C7E",marginBottom:5}}>Entered in Step 1. To change it, go back to <button style={{fontFamily:"inherit",fontSize:13,fontWeight:600,color:"#01236D",background:"none",border:"none",padding:0,cursor:"pointer",textDecoration:"underline"}} onClick={function(){setStepAndSave(0);window.scrollTo(0,0);}}>Step 1 - Business Details</button>.</div>
          <div style={Object.assign({},ta(3),{background:"#FCFCFA",color:"#5A6C7E",whiteSpace:"pre-wrap",cursor:"not-allowed",overflow:"auto"})}>{fdRef.current.position||"Not yet entered - add it in Step 1."}</div>
          <div style={{marginBottom:14}}/>
          </>)}
          {sw("values")&&(<>
          <div style={{fontSize:13,fontWeight:500,color:"#01236D",marginBottom:4,display:"block"}}>Values{Andi("values")}</div>
          {AndiSays("values")}<div style={{fontSize:13,color:"#5A6C7E",marginBottom:6}}>The principles that guide your business</div>
          <div style={{display:"flex",alignItems:"center",gap:0}}><button style={valLoading?suggestBtnBusy:suggestBtn} onClick={function(){suggestValues();}} disabled={valLoading}>{valLoading?busyLabel("Working on it…"):"Suggest with AI"}</button>{ReviseButtons({id:"val",has:!!(fdRef.current.values||"").trim(),loading:valLoading,run:suggestValues})}<span style={{fontSize:11,color:"#29384A",marginLeft:8,fontStyle:"italic"}}>Remember to fact check AI suggestions and change anything that is not how you actually run your business.</span></div>
          <div key={"val-"+valVersion} style={{marginTop:8}}>
            <textarea rows={1} ref={growRef} onInput={growOn} style={ta(3)} defaultValue={fdRef.current.values||""} placeholder="e.g. Simplicity - we remove complexity, not add to it..." onChange={function(e){fdRef.current.values=e.target.value;saveToStorage();}}/>
          </div>
          <div style={{marginBottom:14}}/>
          </>)}
          {sw("goals")&&(<>
          <div style={{fontSize:13,fontWeight:500,color:"#01236D",marginBottom:4,display:"block"}}>Goals{Andi("goals")}</div>
          {AndiSays("goals")}
          <span style={{fontSize:13,color:"#29384A",marginBottom:6,display:"block"}}>The main steps to achieve success</span>
          <div style={{display:"flex",alignItems:"center",gap:0,marginBottom:8}}><button style={goalLoading?suggestBtnBusy:suggestBtn} onClick={function(){suggestGoals();}} disabled={goalLoading}>{goalLoading?busyLabel("Working on it\u2026"):"Suggest with AI"}</button>{ReviseButtons({id:"goals",has:goals.some(function(g){return !!(g||"").trim();}),loading:!!goalLoading,run:suggestGoals})}<span style={{fontSize:11,color:"#29384A",marginLeft:8,fontStyle:"italic"}}>Remember to fact check AI suggestions and add any other Goals the business should have.</span></div>
          <div style={{display:"flex",flexDirection:"column",gap:8}}>
            {goals.map(function(g,i){var gs={display:"flex",gap:8,alignItems:"flex-start",marginBottom:6};return (<div key={i} style={gs}><div style={{fontSize:13,fontWeight:700,color:"#5A6C7E",width:18,flexShrink:0,paddingTop:10}}>{i+1}</div><input style={Object.assign({},inp,{flex:1})} value={g} placeholder={"e.g. Reach 500 paying customers within 12 months..."} onChange={function(e){var n=goals.slice();n[i]=e.target.value;setGoalsAndSave(n);}}/></div>);})}
          </div>
          <div style={{marginBottom:14}}/>
          </>)}
          {sw("extra2")&&(<>
          <div style={{fontSize:13,fontWeight:500,color:"#01236D",marginBottom:4,display:"block"}}>Anything else?</div>
          <textarea rows={1} ref={growRef} onInput={growOn} key="extra2" style={ta(2)} defaultValue={fdRef.current["extra2"]||""} placeholder="Optional..." onChange={function(e){fdRef.current["extra2"]=e.target.value;saveToStorage();}}/>
          </>)}
        </>
      );}},
    {label:"Step 4 of 5 - Making it Happen",title:"Tell us how your business will achieve its goals",desc:<span>What will it take to achieve success?</span>,
      render:function(){return (<>
          {sw("g4")&&(<>
          <div style={{fontSize:13,fontWeight:500,color:"#01236D",marginBottom:4,display:"block"}}>Business Goals</div>
          <span style={{fontSize:13,color:"#5A6C7E",marginBottom:6,display:"block"}}>From Step 3 — read only. <button style={{background:"none",border:"none",color:"#01236D",fontSize:13,cursor:"pointer",padding:0,fontFamily:"inherit"}} onClick={function(){goToQuestion(2,"goals");}}>Edit in Step 3</button></span>
          <div style={{display:"flex",flexDirection:"column",gap:12}}>
            {goals.map(function(g,i){
              if(!g)return null;
              return (<div key={i} style={{border:"1px solid #E3E8F0",borderRadius:6,padding:"12px 14px",background:"#FCFCFA"}}>
                <div style={{display:"flex",gap:8,alignItems:"flex-start",marginBottom:10}}>
                  <div style={{fontSize:13,fontWeight:700,color:GREEN_DARK,width:18,flexShrink:0,paddingTop:2}}>{i+1}</div>
                  <div style={{fontSize:15,fontWeight:500,color:"#29384A",lineHeight:1.4}}>{g}</div>
                </div>
                <div style={{display:"flex",flexDirection:"column",gap:8,paddingLeft:26}}>
                  <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:2}}><button style={goalCardLoading[i]?suggestBtnBusy:suggestBtn} disabled={!!goalCardLoading[i]} onClick={function(){suggestGoalCard(i);}}>{goalCardLoading[i]?busyLabel("Working\u2026"):"Suggest with AI"}</button>{ReviseButtons({id:"gc"+i,has:!!((fdRef.current["goalHow"+(i+1)]||"")+(fdRef.current["goalRes"+(i+1)]||"")).trim(),loading:!!goalCardLoading[i],run:function(m,nt){suggestGoalCard(i,m,nt);}})}<span style={{fontSize:11,color:"#29384A",fontStyle:"italic"}}>Remember to fact check AI suggestions and add any other ways the business will achieve its goals and resources needed.</span></div>
                  <div key={"ghow"+i+"-"+(goalCardVer[i]||0)}>
                    <div style={{fontSize:13,fontWeight:500,color:"#29384A",marginBottom:3}}>How will you achieve this goal?</div>
                    <textarea rows={1} ref={growRef} onInput={growOn} style={ta(2)} defaultValue={fdRef.current["goalHow"+(i+1)]||""} placeholder="e.g. Launch targeted social media campaign..." onChange={function(e){fdRef.current["goalHow"+(i+1)]=e.target.value;saveToStorage();}}/>
                  </div>
                  <div key={"gres"+i+"-"+(goalCardVer[i]||0)}>
                    <label style={{fontSize:13,fontWeight:500,color:"#29384A",marginBottom:3,display:"block"}}>Resources needed</label>
                    <textarea rows={1} ref={growRef} onInput={growOn} style={ta(2)} defaultValue={fdRef.current["goalRes"+(i+1)]||""} placeholder="e.g. Marketing manager, design tools..." onChange={function(e){fdRef.current["goalRes"+(i+1)]=e.target.value;saveToStorage();}}/>
                  </div>
                </div>
              </div>);
            })}
          </div>
          {!goals.some(Boolean)&&(
            <div style={{background:"#EAF0F9",border:"1px solid #E3E8F0",borderRadius:8,padding:"11px 13px",
              fontSize:13,color:"#29384A",lineHeight:1.5}}>
              You have not set any goals yet, and this step is about what it will take to reach them.{" "}
              <button style={{fontFamily:"inherit",fontSize:13,fontWeight:600,color:"#01236D",background:"none",
                border:"none",cursor:"pointer",padding:0,textDecoration:"underline"}}
                onClick={function(){goToQuestion(2,"goals");}}>Add your goals</button>{" "}
              and this step fills itself in.
            </div>
          )}
          <div style={{marginBottom:14}}/>
          </>)}
          {sw("spend4")&&(<>
          <div style={{display:"flex",gap:12,alignItems:"flex-start",flexWrap:"wrap"}}>
            <div style={{flex:"1 1 300px",minWidth:0}}>
              <div style={{fontSize:13,fontWeight:500,color:"#01236D",marginBottom:4,display:"block"}}>How many extra sales units will each goal deliver over the next 12 months?{Andi("goalSales")}</div>
              {AndiSays("goalSales")}
              <span style={{fontSize:13,color:"#29384A",marginBottom:6,display:"block"}}>One line per goal, so the total is easy to check. Leave a goal blank if it does not add sales.</span>
              <div style={{fontSize:13,color:"#29384A",background:"#EAF0F9",border:"1px solid #E3E8F0",borderRadius:6,padding:"7px 10px",marginBottom:8,lineHeight:1.5}}>Tip: if your business provides services, units may be hours or jobs.</div>
              <div style={{marginBottom:6}}><button style={gsLoading?suggestBtnBusy:suggestBtn} onClick={suggestGoalSales} disabled={gsLoading}>{gsLoading?busyLabel("Working on it\u2026"):"Suggest with AI"}</button></div>
              <div key={"gs-"+gsVersion}>
                {goals.map(function(g,gi){
                  if(!g)return null;
                  return (
                    <div key={gi} style={{display:"flex",gap:8,alignItems:"center",marginBottom:6,flexWrap:"wrap"}}>
                      <span style={{flex:"1 1 170px",minWidth:0,fontSize:13,color:"#29384A",lineHeight:1.4}}>
                        <strong style={{color:"#01236D"}}>Goal {gi+1}:</strong> {g.length>70?g.slice(0,69)+"\u2026":g}
                      </span>
                      <input style={Object.assign({},inp,{flex:"0 0 110px",textAlign:"right"})} defaultValue={goalSalesFor(gi)} placeholder="0" onChange={function(e){setGoalSalesFor(gi,e.target.value);}}/>
                    </div>
                  );
                })}
                {!goals.filter(Boolean).length&&<div style={{fontSize:13,color:"#5A6C7E",padding:"6px 0"}}>Add your goals in Step 3 first.</div>}
                {!!goals.filter(Boolean).length&&(
                  <div style={{display:"flex",justifyContent:"flex-end",gap:8,fontSize:13,color:"#5A6C7E",marginTop:2}}>
                    12-month total: <strong style={{color:"#01236D"}}>{Math.round(goalSalesSum()).toLocaleString()} units</strong>
                  </div>
                )}
              </div>
            </div>
            <div style={{flex:"1 1 300px",minWidth:0}}>
              <div style={{fontSize:13,fontWeight:500,color:"#01236D",marginBottom:4,display:"block"}}>Which expenses will increase to deliver each goal?{Andi("goalExpenses")}</div>
          {AndiSays("goalExpenses")}
              <span style={{fontSize:13,color:"#29384A",marginBottom:6,display:"block"}}>Pick the category and give the 12-month amount. For a new hire or contractor, choose Team or Contractors and enter the annual amount and start month.</span>
              <div style={{marginBottom:6}}><button style={geLoading?suggestBtnBusy:suggestBtn} onClick={suggestGoalExpenses} disabled={geLoading}>{geLoading?busyLabel("Working on it\u2026"):"Suggest with AI"}</button></div>
              <div key={"ge-"+geVersion}>
                {goals.map(function(g,gi){
                  if(!g)return null;
                  var row=goalExpFor2(gi);
                  return (
                    <div key={gi} style={{marginBottom:8}}>
                      <div style={{fontSize:13,color:"#29384A",marginBottom:3,lineHeight:1.4}}>
                        <strong style={{color:"#01236D"}}>Goal {gi+1}:</strong> {g.length>70?g.slice(0,69)+"\u2026":g}
                      </div>
                      <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
                        <select style={Object.assign({},sel,{flex:"1 1 180px",minWidth:0})} value={row.id} onChange={function(e){setGoalExpFor(gi,e.target.value,row.amt);}}>
                          <option value="">No extra cost</option>
                          {expCats.map(function(ec){return <option key={ec.id} value={ec.id}>{ec.l}</option>;})}
                        </select>
                        <input style={Object.assign({},inp,{flex:"0 0 130px",textAlign:"right"})} defaultValue={row.amt} placeholder="Annual $" onChange={function(e){setGoalExpFor(gi,row.id,e.target.value);}}/>
                        {!!row.id&&(
                          <select style={Object.assign({},sel,{flex:"0 0 150px"})} value={row.start||""} onChange={function(e){setGoalExpFor(gi,row.id,row.amt,e.target.value);}}>
                            <option value="">Starts {monthNameFor(1)}</option>
                            {Array.from({length:11},function(_,k){var m=k+2;return <option key={m} value={String(m)}>Starts {monthNameFor(m)}</option>;})}
                          </select>
                        )}
                      </div>
                      {!!row.id&&!!parseFloat(row.amt)&&(
                        <div style={{fontSize:13,color:"#5A6C7E",marginTop:4}}>
                          {row.start&&parseInt(row.start)>1
                            ? <span>{fmt(parseFloat(row.amt)/12)} a month for {goalExpMonthsFor(row)} of the 12 months &mdash; <strong style={{color:"#01236D"}}>{fmt(goalExpRowCost(row))}</strong> in this forecast</span>
                            : <span>{fmt(parseFloat(row.amt)/12)} a month, full year &mdash; <strong style={{color:"#01236D"}}>{fmt(goalExpRowCost(row))}</strong> in this forecast</span>}
                        </div>
                      )}
                    </div>
                  );
                })}
                {!goals.filter(Boolean).length&&<div style={{fontSize:13,color:"#5A6C7E",padding:"6px 0"}}>Add your goals in Step 3 first.</div>}
                {!!goals.filter(Boolean).length&&(
                  <div style={{display:"flex",justifyContent:"flex-end",fontSize:13,color:"#5A6C7E",marginTop:2}}>
                    12-month total: <strong style={{color:"#01236D",marginLeft:5}}>{fmt(goalExpTotalSum())}</strong>
                  </div>
                )}
              </div>
            </div>
          </div>
          </>)}
          {sw("extra4")&&(<>
          <div style={{fontSize:13,fontWeight:500,color:"#01236D",marginBottom:4,display:"block"}}>Anything else?</div>
          <textarea rows={1} ref={growRef} onInput={growOn} key="extra4" style={ta(2)} defaultValue={fdRef.current["extra4"]||""} placeholder="Optional..." onChange={function(e){fdRef.current["extra4"]=e.target.value;saveToStorage();}}/>
          </>)}
        </>
      );}},
    {label:"Step 5 of 5 - Financial Information",title:"Tell us about your business finances",desc:<span>These numbers will determine your 12-month cashflow forecast.</span>,
      render:function(){
        var s5tabs=["Inputs","Cashflow","Graphs","What If","Health check"];
        var s5key=["inputs","cashflow","graphs","whatif","healthcheck"].indexOf(previewTab)>=0?previewTab:"inputs";
        return (<>
          <div style={{display:"flex",gap:12,alignItems:"center",justifyContent:"space-between",flexWrap:"wrap",marginBottom:20}}>
          <div style={{display:"inline-flex",gap:4,background:"#EAF0F9",border:"1px solid #E3E8F0",borderRadius:12,padding:4,maxWidth:"100%",overflowX:"auto"}}>
            {s5tabs.map(function(t){
              var k=t.toLowerCase().replace(" ","");
              var active=s5key===k;
              return <button key={t} style={{
                fontFamily:"inherit",fontSize:15,fontWeight:active?700:600,
                padding:"10px 22px",border:"none",borderRadius:6,cursor:"pointer",whiteSpace:"nowrap",
                background:active?"#01236D":"transparent",
                color:active?"#fff":"#29384A",
                boxShadow:active?"0 2px 6px rgba(1,35,109,0.25)":"none"
              }} onClick={function(){setPreviewTab(k);}}>{t}</button>;
            })}
          </div>
          {s5key==="cashflow"&&(
            <button style={{fontFamily:"inherit",fontSize:13,fontWeight:600,padding:"9px 18px",borderRadius:6,border:"none",background:"#01236D",color:"#fff",cursor:"pointer",flexShrink:0}}
              onClick={function(){downloadCashflowExcel();}}>Download Excel (.xlsx)</button>
          )}
          </div>
          {/* The note lives on the Summary screen, directly beneath the Word
              and Excel buttons it is about. Here it was a page-level banner
              above someone's forecast, shown on every visit whether or not
              they intended to download anything - and with the profit-to-cash
              sentence added below the strip, the tab had three blocks of
              explanation stacked before any figures. */}
          {s5key==="inputs"&&(<>
            {/* Guided mode: where you are, what is left, and how to get out of it. */}
          {finMode==="guided"&&(
            <div style={{background:"#fff",border:"1px solid #E3E8F0",borderRadius:12,padding:"12px 14px",marginBottom:16}}>
              <div style={{display:"flex",alignItems:"center",gap:10,flexWrap:"wrap",marginBottom:10}}>
                <span style={{fontSize:12,fontWeight:700,color:"#01236D",letterSpacing:"0.04em",textTransform:"uppercase"}}>
                  Question {finIdx()+1} of {finCount()}
                </span>
                <span style={{fontSize:14,fontWeight:600,color:"#29384A"}}>{finNow().l}</span>
                <span style={{fontSize:12.5,color:"#5A6C7E"}}>{finNow().hint}</span>
                <button style={{marginLeft:"auto",fontFamily:"inherit",fontSize:12.5,color:"#01236D",background:"none",
                  border:"none",cursor:"pointer",textDecoration:"underline",padding:0}}
                  onClick={function(){chooseFinMode("all");}}>Show all sections instead</button>
              </div>
              <div style={{display:"flex",gap:4,marginBottom:12}}>
                {finFlow().map(function(st,idx){
                  var done=idx<finIdx(), here=idx===finIdx();
                  return <button key={st.id} title={st.l} aria-label={"Go to "+st.l}
                    onClick={function(){setFinStep(idx);}}
                    style={{flex:1,height:6,borderRadius:3,border:"none",cursor:"pointer",padding:0,
                      background:here?"#01236D":done?"#1F7A7C":"#E3E8F0"}}/>;
                })}
              </div>
              <div style={{display:"flex",gap:10,alignItems:"center",flexWrap:"wrap"}}>
                <button style={{fontFamily:"inherit",fontSize:14,fontWeight:600,padding:"10px 18px",borderRadius:9,
                  border:"1px solid #E3E8F0",background:"#fff",color:"#29384A",cursor:"pointer"}}
                  onClick={function(){
                    if(finIdx()>0){setFinStep(finIdx()-1);}
                    else{setShowDirection(false);setStepAndSave(3);setQStep(Math.max(0,stepFlow(3).length-1));}
                    window.scrollTo(0,0);
                  }}>&larr; {finIdx()>0?"Back":"Back to How"}</button>
                {finIdx()<finCount()-1?(
                  <button style={{fontFamily:"inherit",fontSize:15,fontWeight:700,padding:"11px 26px",borderRadius:9,
                    border:"none",background:"#01236D",color:"#fff",cursor:"pointer",marginLeft:"auto"}}
                    onClick={function(){setFinStep(finIdx()+1);window.scrollTo(0,0);}}>
                    Next: {finNext().l} &rarr;
                  </button>
                ):(
                  <button style={{fontFamily:"inherit",fontSize:15,fontWeight:700,padding:"11px 26px",borderRadius:9,
                    border:"none",background:"#1F7A7C",color:"#fff",cursor:"pointer",marginLeft:"auto"}}
                    onClick={function(){setPreviewTab("cashflow");window.scrollTo(0,0);}}>
                    See your cashflow &rarr;
                  </button>
                )}
              </div>
            </div>
          )}
          {finMode!=="guided"&&(
            <div style={{marginBottom:12}}>
              <button style={{fontFamily:"inherit",fontSize:12.5,color:"#01236D",background:"none",border:"none",
                cursor:"pointer",textDecoration:"underline",padding:0}}
                onClick={function(){chooseFinMode("guided");setFinStep(0);}}>Take me through it one section at a time</button>
            </div>
          )}
          {(finMode!=="guided"||["setup","volume","price","cost"].indexOf(finNow().id)>=0)&&StartingFigures()}
            {finVisible("start")&&(<><FinSection plainTitle={finMode==="guided"} open={finIsOpen("start")} onToggle={function(){finToggle("start");}} title="1. Starting position" hint="where you are today">
            {fw("setup")&&(<>
            {/* What the business sells decides the words used from here on,
                and whether stock is asked about at all, so it is the first
                thing on the first screen. */}
            <div style={{marginBottom:16}}>
              <div style={{fontSize:13,fontWeight:500,color:"#01236D",marginBottom:6,display:"block"}}>What does the business sell?</div>
              <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
                {SELLS_OPTS.map(function(o){
                  var on=(fdRef.current.sells||"")===o.k;
                  return (<button key={o.k} type="button"
                    aria-pressed={on}
                    onClick={function(){
                      fdRef.current.sells=on?"":o.k;
                      // A services business holds no opening stock, so the
                      // question is closed off in the next screen - and any
                      // figure already entered there is cleared, rather than
                      // sitting out of sight and still being counted.
                      if(fdRef.current.sells==="services"){fdRef.current.openStock="";fdRef.current.stockMonths="0";}
                      saveToStorage();refreshLive();
                      setAvgSalesVer(function(v){return v+1;});
                    }}
                    style={{fontFamily:"inherit",fontSize:13.5,fontWeight:on?700:500,
                      padding:"9px 16px",borderRadius:8,cursor:"pointer",
                      border:"1px solid "+(on?"#01236D":"#D8E2F0"),
                      background:on?"#01236D":"#fff",color:on?"#fff":"#29384A"}}>{o.l}</button>);
                })}
              </div>
            </div>
            {/* Two columns, two rows, so the second question on each side
                starts at the same height whatever the first one above it
                happens to be. One column on a phone. */}
            <div style={{display:"flex",gap:12,alignItems:"flex-start",flexWrap:"wrap",marginBottom:4}}>
              <div style={{flex:"1 1 320px",minWidth:0}}>
                <div style={{marginBottom:14}}>
                  <div style={{fontSize:13,fontWeight:500,color:"#01236D",marginBottom:4,display:"block"}}>Currency</div>
                  <select style={sel} value={curSym}
                    onChange={function(e){
                      var v=e.target.value;
                      setCurrency(v);setCurSym(v);
                      fdRef.current.currencySym=v;
                      saveToStorage();refreshLive();
                    }}>
                    {CURRENCIES.map(function(c){return <option key={c.code} value={c.sym}>{c.label}</option>;})}
                  </select>
                  <div style={{fontSize:12.5,color:"#5A6C7E",marginTop:5,lineHeight:1.5}}>Used for every figure in your forecast, and in the Word and Excel exports.</div>
                </div>
              </div>
              <div style={{flex:"1 1 320px",minWidth:0}}>
                <div style={{marginBottom:14}}>
                  <div style={{fontSize:13,fontWeight:500,color:"#01236D",marginBottom:4,display:"block"}}>Cashflow start date (Month 1)</div>
                  <div style={{display:"flex",gap:8}}>
                    <select style={{...sel,flex:1}} value={(cfStart||"").split("-")[1]||""} onChange={function(e){var parts=(cfStart||"----").split("-");parts[1]=e.target.value;var newVal=(parts[0]||String(new Date().getFullYear()))+"-"+parts[1];fdRef.current.cfStartDate=newVal;setCfStart(newVal);saveToStorage();refreshLive();}}>
                      <option value="">Month</option>
                      {["01","02","03","04","05","06","07","08","09","10","11","12"].map(function(m,i){return <option key={m} value={m}>{["January","February","March","April","May","June","July","August","September","October","November","December"][i]}</option>;})}
                    </select>
                    <select style={{...sel,flex:1}} value={(cfStart||"").split("-")[0]||""} onChange={function(e){var parts=(cfStart||"----").split("-");parts[0]=e.target.value;var newVal=parts[0]+"-"+(parts[1]||"01");fdRef.current.cfStartDate=newVal;setCfStart(newVal);saveToStorage();refreshLive();}}>
                      <option value="">Year</option>
                      {Array.from({length:10},function(_,i){var y=new Date().getFullYear()-2+i;return <option key={y} value={String(y)}>{y}</option>;})}
                    </select>
                  </div>
                  <div style={{fontSize:12.5,color:"#5A6C7E",marginTop:5,lineHeight:1.5}}>The first month of the 12-month forecast.</div>
                </div>
              </div>
            </div>

            {/* The two questions the forecast gets measured against: what it
                takes to get going, and what the owner has to live on. Most
                people have no idea what the first one comes to, so the AI is
                offered right beside it. */}
            <div style={{display:"flex",gap:12,alignItems:"flex-start",flexWrap:"wrap"}}>
              <div style={{flex:"1 1 320px",minWidth:0}}>
                <div style={{marginBottom:14}}>
                  <div style={{fontSize:13,fontWeight:500,color:"#01236D",marginBottom:4,display:"block"}}>How much do you need to start or grow the business?</div>
                  <span style={{fontSize:12.5,color:"#5A6C7E",marginBottom:5,display:"block",lineHeight:1.5,minHeight:38}}>Setting up, equipment, stock, and enough to cover the months before it pays for itself.</span>
                  {MoneyField({k:"needCapital",ph:"e.g. 25,000",inputKey:"needCap"+ncVer,
                    label:"It comes in over several months"})}
                  <div style={{display:"flex",alignItems:"center",gap:8,marginTop:8,flexWrap:"wrap"}}>
                    <button style={ncAiLoad?suggestBtnBusy:suggestBtn} disabled={ncAiLoad}
                      onClick={function(){suggestStartCapital();}}>
                      {ncAiLoad?busyLabel("Working on it\u2026"):"Suggest with AI"}
                    </button>
                    <span style={{fontSize:11,color:"#29384A",fontStyle:"italic",flex:"1 1 160px",minWidth:0,lineHeight:1.5}}>Remember to fact check AI suggestions and add any other relevant information.</span>
                  </div>
                  {!!ncAi&&(
                    <div style={{marginTop:8,background:"#EAF0F9",border:"1px solid #E3E8F0",borderRadius:6,padding:"12px 14px"}}>
                      {ncAi.error
                        ?<div style={{fontSize:13,color:"#B14A38",lineHeight:1.55}}>{ncAi.error}</div>
                        :(<div>
                            <div style={{fontSize:13,color:"#29384A",lineHeight:1.6}}>
                              Suggested <strong style={{color:"#01236D",fontSize:16}}>{fmt(ncAi.amount)}</strong> to get going
                            </div>
                            {!!(ncAi.items||[]).length&&(
                              <ul style={{margin:"8px 0 0 18px",padding:0,fontSize:12.5,color:"#29384A",lineHeight:1.7}}>
                                {ncAi.items.map(function(it,i){
                                  // Every item says where it lands, including the ones that
                                  // are not spent on anything - they are the working capital
                                  // that covers the months before the business pays for itself.
                                  var svcHere=(fdRef.current.sells||"")==="services";
                                  var dest=it.cat==="asset"?"equipment"
                                    :((it.cat==="stock"&&!svcHere)?"stock"
                                    :"stays in the bank as working capital");
                                  return (<li key={i}>{it.label}{it.amount?" \u2014 "+fmt(it.amount):""}
                                    <span style={{color:"#5A6C7E"}}>{" \u2192 "+dest}</span></li>);
                                })}
                              </ul>
                            )}
                            {!!ncAi.why&&<div style={{fontSize:12.5,color:"#5A6C7E",lineHeight:1.6,marginTop:8}}>{ncAi.why}</div>}
                            <div style={{marginTop:10}}>
                              <button style={Object.assign({},suggestBtn,{background:"#01236D"})}
                                onClick={function(){
                                  var f=fdRef.current;
                                  f.needCapital=String(ncAi.amount);
                                  // Split the tagged items into the two spend fields. Anything
                                  // tagged other stays unallocated - it is working capital and
                                  // setting-up costs, which have no field of their own.
                                  var svcNow=(f.sells||"")==="services";
                                  var sum=function(c){return (ncAi.items||[]).reduce(function(a,it){
                                    return a+(it.cat===c?(it.amount||0):0);},0);};
                                  var onA=sum("asset"), onS=svcNow?0:sum("stock");
                                  // Never allocate more than the funding itself.
                                  if(onA+onS>ncAi.amount&&onA+onS>0){
                                    var sc=ncAi.amount/(onA+onS);
                                    onA=Math.round(onA*sc); onS=Math.round(onS*sc);
                                  }
                                  // Only fill a field that is empty and not already on a
                                  // month-by-month grid - a figure already there is theirs.
                                  var free=function(k){
                                    return !gridChecks[k]&&!seriesTotal(oneOffSeries(f[k]));
                                  };
                                  if(onA&&free("capOnAssets"))f.capOnAssets=String(onA);
                                  if(onS&&!svcNow&&free("capOnStock"))f.capOnStock=String(onS);
                                  saveToStorage();refreshLive();
                                  setNcVer(function(v){return v+1;});
                                  setNcAi(null);
                                }}>Use these figures</button>
                            </div>
                          </div>)}
                    </div>
                  )}
                </div>
              </div>
              <div style={{flex:"1 1 320px",minWidth:0}}>
                <div style={{marginBottom:14}}>
                  <div style={{fontSize:13,fontWeight:500,color:"#01236D",marginBottom:4,display:"block"}}>How much do you need to draw from the business?{Andi("drawings")}</div>
          {AndiSays("drawings")}
                  <span style={{fontSize:12.5,color:"#5A6C7E",marginBottom:5,display:"block",lineHeight:1.5,minHeight:38}}>What you need to live on. Say whether that is a year or a month.</span>
                  <input style={inp} defaultValue={fdRef.current.needIncome||""} placeholder="e.g. 60,000 a year" onChange={function(e){fdRef.current.needIncome=e.target.value;saveToStorage();refreshLive();}}/>
                  {String(fdRef.current.needIncome||"").trim()&&(
                    <div style={{marginTop:8,background:"#FBF4E6",border:"1px solid #E8D6AC",borderRadius:8,
                      padding:"9px 11px",fontSize:12.5,color:"#7A5E18",lineHeight:1.5}}>
                      {drawingsTaxNote()}
                    </div>
                  )}
                </div>
              </div>
            </div>
                {(function(){
                  // Only worth asking once there is a figure to ask about.
                  var tot=seriesTotal(oneOffSeries(fdRef.current.needCapital));
                  if(!tot)return null;
                  var src=String(fdRef.current.capSource||"own");
                  var loanPart=src==="loan"?tot:(src==="part"?seriesTotal(oneOffSeries(fdRef.current.capLoan)):0);
                  var onAssets=seriesTotal(oneOffSeries(fdRef.current.capOnAssets));
                  var onStock=seriesTotal(oneOffSeries(fdRef.current.capOnStock));
                  // Whether any of it happens after month 1, so the wording
                  // below does not insist everything lands at the start.
                  var later=function(k){var a=oneOffSeries(fdRef.current[k]);
                    for(var n=1;n<12;n++)if(a[n])return true;return false;};
                  var buyLater=later("capOnAssets")||later("capOnStock");
                  var drawLater=src==="loan"?later("needCapital"):later("capLoan");
                  var svc=(fdRef.current.sells||"")==="services";
                  var left=tot-onAssets-onStock;
                  var set=function(k,v){fdRef.current[k]=v;saveToStorage();refreshLive();};
                  var lbl={fontSize:12.5,fontWeight:500,color:"#01236D",marginBottom:4,display:"block"};
                  var opt=function(k,l){
                    var on=src===k;
                    return (<button key={k} type="button" aria-pressed={on}
                      onClick={function(){set("capSource",k);}}
                      style={{fontFamily:"inherit",fontSize:12.5,fontWeight:on?700:500,
                        padding:"7px 13px",borderRadius:8,cursor:"pointer",
                        border:"1px solid "+(on?"#01236D":"#D8E2F0"),
                        background:on?"#01236D":"#fff",color:on?"#fff":"#29384A"}}>{l}</button>);
                  };
                  return (<div style={{marginTop:10,background:"#FCFCFA",border:"1px solid #E3E8F0",borderRadius:10,padding:"12px 13px"}}>
                    <div style={lbl}>Where is it coming from?</div>
                    <div style={{display:"flex",gap:8,flexWrap:"wrap",marginBottom:10}}>
                      {opt("own","My own or investors\u2019 money")}
                      {opt("loan","A loan")}
                      {opt("part","Part loan")}
                    </div>
                    {src==="part"&&(
                      <div style={{marginBottom:10}}>
                        <div style={lbl}>How much of it is the loan?</div>
                        {MoneyField({k:"capLoan",ph:"e.g. 15,000",style:Object.assign({},inp,{maxWidth:200}),
                          label:"It is drawn down over several months"})}
                      </div>
                    )}
                    {loanPart>0&&(
                      <div style={{display:"flex",gap:10,flexWrap:"wrap",marginBottom:10}}>
                        <div style={{flex:"1 1 140px",minWidth:0}}>
                          <div style={lbl}>Interest rate</div>
                          <input style={inp} defaultValue={fdRef.current.capRate||""} placeholder="e.g. 9"
                            onChange={function(e){set("capRate",e.target.value);}}/>
                        </div>
                        <div style={{flex:"1 1 160px",minWidth:0}}>
                          <div style={lbl}>Repaid over</div>
                          <select style={sel} value={fdRef.current.capYears||""}
                            onChange={function(e){set("capYears",e.target.value);}}>
                            <option value="">Not yet decided</option>
                            {[1,2,3,4,5,7,10].map(function(y){return <option key={y} value={String(y)}>{y+" year"+(y>1?"s":"")}</option>;})}
                          </select>
                        </div>
                      </div>
                    )}
                    <div style={lbl}>What will it be spent on?</div>
                    <div style={{display:"flex",gap:10,flexWrap:"wrap"}}>
                      <div style={{flex:"1 1 150px",minWidth:0}}>
                        <span style={{fontSize:12,color:"#5A6C7E",display:"block",marginBottom:3}}>Equipment and vehicles</span>
                        {MoneyField({k:"capOnAssets",ph:"e.g. 20,000",label:"Bought over several months",inputKey:"capA"+ncVer})}
                      </div>
                      <div style={{flex:"1 1 150px",minWidth:0}}>
                        <span style={{fontSize:12,color:"#5A6C7E",display:"block",marginBottom:3}}>{svc?"Stock \u2014 not needed":"Stock"}</span>
                        {svc
                          ? <input disabled key="capStock-off"
                              style={Object.assign({},inp,{background:"#F4F6FA",color:"#97A3B4",cursor:"not-allowed"})}
                              defaultValue="" placeholder=""/>
                          : MoneyField({k:"capOnStock",ph:"e.g. 5,000",label:"Bought over several months",inputKey:"capS"+ncVer})}
                      </div>
                      {/* Not a field, because working capital is not something you
                          buy - it is the part of the funding you do not spend, which
                          is what carries the business through the months before it
                          pays for itself. Shown so the three figures visibly add up
                          to what is being raised. */}
                      <div style={{flex:"1 1 150px",minWidth:0}}>
                        <span style={{fontSize:12,color:"#5A6C7E",display:"block",marginBottom:3}}>Working capital</span>
                        <div style={Object.assign({},inp,{background:"#F4F6FA",
                          color:left<0?"#B14A38":"#29384A",fontWeight:600,
                          display:"flex",alignItems:"center"})}>{fmt(left)}</div>
                        <div style={{fontSize:11,color:"#5A6C7E",marginTop:4,lineHeight:1.45}}>
                          {left<0?"More than you are raising":"Stays in the bank"}</div>
                      </div>
                    </div>
                    <div style={{fontSize:12,color:left<0?"#B14A38":"#5A6C7E",marginTop:8,lineHeight:1.5}}>
                      {left<0
                        ?("That is "+fmt(-left)+" more than the "+fmt(tot)+" you are raising.")
                        :(onAssets||onStock
                           ?((buyLater?"Bought in the months you have set, so it leaves the bank then. ":"Bought in month 1, so it leaves the bank then. ")
                             +"The rest stays in the bank to cover the months before the business pays for itself"
                             +(onAssets?(buyLater?", and the equipment depreciates from the month it is bought":", and the equipment depreciates from month 1"):"")+".")
                           :"Anything you do not spend stays in the bank to cover the months before the business pays for itself.")}
                      {loanPart>0&&(fdRef.current.capYears
                        ?(" The "+fmt(loanPart)+" loan is owed "+(drawLater?"as each part is drawn, with interest, and each part repaid over ":"from month 1, with interest, and repaid over ")+fdRef.current.capYears+" year"+(parseFloat(fdRef.current.capYears)>1?"s":"")+".")
                        :" Choose how long the loan runs and the repayments will be worked out for you.")}
                    </div>
                  </div>);
                })()}
            {/* The figure above is what has to be found, not what the business
                already has. Said here because the two are easy to confuse. */}
            <div style={{display:"flex",alignItems:"flex-start",gap:9,
              background:"#FCFCFA",border:"1px solid #E3E8F0",borderRadius:10,padding:"11px 13px",marginBottom:4}}>
              <span style={{fontSize:14,lineHeight:1.4,color:"#5A6C7E",flexShrink:0}}>&#9432;</span>
              <span style={{fontSize:12.5,color:"#29384A",lineHeight:1.55}}>
                <strong style={{color:"#01236D"}}>Already trading?</strong> This screen is about what you need to
                find. What the business already has &mdash; cash in the bank, what you are owed and what you owe,
                stock, equipment and loans &mdash; is asked next, under Where you are today.
              </span>
            </div>
            </>)}
            {fw("trading")&&(<>
            <div style={{marginBottom:14}}/>
            <div style={{display:"flex",alignItems:"flex-start",gap:9,marginBottom:14,
              background:"#FCFCFA",border:"1px solid #E3E8F0",borderRadius:10,padding:"11px 13px"}}>
              <input type="checkbox" id="chkFinDetail" style={{width:16,height:16,cursor:"pointer",accentColor:GREEN,flexShrink:0,marginTop:2}}
                checked={!!finDetail}
                onChange={function(e){chooseFinDetail(e.target.checked);refreshLive();}}/>
              <label htmlFor="chkFinDetail" style={{fontSize:13,color:"#29384A",cursor:"pointer",lineHeight:1.5}}>
                My business is already trading
                <span style={{color:"#5A6C7E"}}> &mdash; ask me what I am owed, what I owe, where my tax account
                stands, and the stock and equipment I hold. Leave this unticked if you are starting out.</span>
              </label>
            </div>
            {/* Laid out the way an accountant reads a balance sheet: what the
                business has down the left, what it owes and what has been put
                into it down the right. With the box unticked only the two
                that apply to anybody are left, one on each side. */}
            <div style={{display:"flex",gap:12,alignItems:"flex-start",flexWrap:"wrap"}}>
              <div style={{flex:"1 1 300px",minWidth:0}}>
                <div style={{marginBottom:14}}>
                  <div style={{fontSize:13,fontWeight:500,color:"#01236D",marginBottom:4,display:"block"}}>Cash in the bank on day one ({curSym})</div>
                  <span style={{fontSize:12.5,color:"#5A6C7E",marginBottom:5,display:"block",lineHeight:1.5}}>What is in the bank account the day the forecast starts.</span>
                  <input style={inp} defaultValue={fdRef.current.openingBalance||""} placeholder="e.g. 5,000" onChange={function(e){fdRef.current.openingBalance=e.target.value;saveToStorage();refreshLive();}}/>
                </div>
                {finDetail&&(<>
                <div style={{marginBottom:14}}>
                  <div style={{fontSize:13,fontWeight:500,color:"#01236D",marginBottom:4,display:"block"}}>Owed to you on day one{Andi("debtors")}</div>
          {AndiSays("debtors")}
                  <span style={{fontSize:12.5,color:"#5A6C7E",marginBottom:5,display:"block",lineHeight:1.5}}>Invoices already out that have not been paid. They come in during month 1 &mdash; enter the full amount that will be banked.{taxReg?" That includes "+taxLabel()+": the whole invoice lands in the bank, and the "+taxLabel()+" on it was already in your last return, so the forecast does not charge it again.":""}</span>
                  <input style={inp} defaultValue={fdRef.current.openDebtors||""} placeholder="e.g. 3,000" onChange={function(e){fdRef.current.openDebtors=e.target.value;saveToStorage();refreshLive();}}/>
                </div>
                <div style={{marginBottom:14}}>
                  <div style={{fontSize:13,fontWeight:500,color:"#01236D",marginBottom:4,display:"block"}}>Equipment and vehicles you own{Andi("assets")}</div>
          {AndiSays("assets")}
                  <span style={{fontSize:12.5,color:"#5A6C7E",marginBottom:5,display:"block",lineHeight:1.5}}>What they are worth now. Only needed if you want depreciation worked out for you.</span>
                  <input style={inp} defaultValue={fdRef.current.openAssets||""} placeholder="e.g. 30,000" onChange={function(e){fdRef.current.openAssets=e.target.value;saveToStorage();refreshLive();}}/>
                </div>
                {(function(){
                  var svc=(fdRef.current.sells||"")==="services";
                  return (<div style={{marginBottom:14}}>
                    <div style={{fontSize:13,fontWeight:500,color:svc?"#97A3B4":"#01236D",marginBottom:4,display:"block"}}>Stock you already hold</div>
                    <span style={{fontSize:12.5,color:"#5A6C7E",marginBottom:5,display:"block",lineHeight:1.5}}>
                      {svc?"Not needed \u2014 you said the business sells services.":"What it cost you. An established business does not have to buy its opening stock again; a new one does."}</span>
                    <input key={"openStock"+(svc?"-off":"")} disabled={svc}
                      style={svc?Object.assign({},inp,{background:"#F4F6FA",color:"#97A3B4",cursor:"not-allowed"}):inp}
                      defaultValue={svc?"":(fdRef.current.openStock||"")} placeholder={svc?"":"e.g. 4,000"}
                      onChange={function(e){fdRef.current.openStock=e.target.value;saveToStorage();refreshLive();}}/>
                  </div>);
                })()}
                </>)}
              </div>
              <div style={{flex:"1 1 300px",minWidth:0}}>
                {finDetail&&(<>
                <div style={{marginBottom:14}}>
                  <div style={{fontSize:13,fontWeight:500,color:"#01236D",marginBottom:4,display:"block"}}>Owed by you on day one{Andi("creditors")}</div>
          {AndiSays("creditors")}
                  <span style={{fontSize:12.5,color:"#5A6C7E",marginBottom:5,display:"block",lineHeight:1.5}}>Supplier bills already received and not yet paid. They go out in month 1 &mdash; enter the full amount you will pay.{taxReg?" That includes "+taxLabel()+", for the same reason: the credit was already claimed in your last return.":""}</span>
                  <input style={inp} defaultValue={fdRef.current.openCreditors||""} placeholder="e.g. 5,000" onChange={function(e){fdRef.current.openCreditors=e.target.value;saveToStorage();refreshLive();}}/>
                </div>
                <div style={{marginBottom:14}}>
                  <div style={{fontSize:13,fontWeight:500,color:"#01236D",marginBottom:4,display:"block"}}>Loans owing on day one</div>
                  <span style={{fontSize:12.5,color:"#5A6C7E",marginBottom:5,display:"block",lineHeight:1.5}}>Term loan or overdraft still to repay. Interest is worked out from this under Depreciation and interest.</span>
                  <input style={inp} defaultValue={fdRef.current.openLoan||""} placeholder="e.g. 50,000"
                    onChange={function(e){fdRef.current.openLoan=e.target.value;saveToStorage();refreshLive();setAvgSalesVer(function(v){return v+1;});}}/>
                </div>
                <div style={{marginBottom:14}}>
                  <div style={{fontSize:13,fontWeight:500,color:"#01236D",marginBottom:4,display:"block"}}>{cap1(taxLabel())} owing on day one</div>
                  <span style={{fontSize:12.5,color:"#5A6C7E",marginBottom:5,display:"block",lineHeight:1.5}}>What your last return left owing, if you are registered. A refund due to you goes in as a negative. This is where the forecast starts its {taxLabel()}, so nothing is taken out of what you are owed or what you owe.</span>
                  <input style={inp} defaultValue={fdRef.current.openGst||""} placeholder="e.g. 2,400" onChange={function(e){fdRef.current.openGst=e.target.value;saveToStorage();refreshLive();}}/>
                </div>
                <div style={{marginBottom:14}}>
                  <div style={{fontSize:13,fontWeight:500,color:"#01236D",marginBottom:4,display:"block"}}>
                    Money you or investors have put in
                    <span style={{fontSize:11,fontWeight:600,color:"#5A6C7E",background:"#EAF0F9",
                      borderRadius:5,padding:"1px 7px",marginLeft:7,letterSpacing:".02em"}}>for the written plan</span>
                  </div>
                  <span style={{fontSize:12.5,color:"#5A6C7E",marginBottom:5,display:"block",lineHeight:1.5}}>Share capital or the owner&rsquo;s own money already in the business. This is background for your written plan and does not change the forecast &mdash; money you still need to raise is asked in question 1.</span>
                  <input style={inp} defaultValue={fdRef.current.equity||""} placeholder="e.g. $30,000 from founder Jane Smith" onChange={function(e){fdRef.current.equity=e.target.value;saveToStorage();}}/>
                </div>
                </>)}
              </div>
            </div>
            <div style={{marginBottom:14}}/>
            </>)}
</FinSection></>)}
            {finVisible("sales")&&(<><FinSection plainTitle={finMode==="guided"} open={finIsOpen("sales")} onToggle={function(){finToggle("sales");}} title="2. Money in" hint="sales and other income">
            {taxNoteHere()&&TaxExclNote("sales")}
            {/* One question, asked once, to set the language and the defaults
                for everything below it. Not a template: it hides no field and
                removes no capability, because plenty of service businesses do
                have a cost of sales - a plumber buys parts, an agency
                subcontracts - and a template that hid the cost field would be
                wrong for exactly those people. */}
            {fw("terms")&&(<>
            {TermsRow({k:"recvLag",label:"When do your customers pay you?",
              help:"Paid on the spot, or invoiced? This is the single biggest thing that separates a profitable business from one that runs out of money."})}
            </>)}
            {fw("volume")&&(<>
            <div style={{fontSize:13,fontWeight:500,color:"#01236D",marginBottom:4,display:"block"}}>{"Monthly "+unitMany()}</div>
            <div style={{fontSize:13,color:"#29384A",background:"#EAF0F9",border:"1px solid #E3E8F0",borderRadius:6,padding:"7px 10px",marginBottom:8,lineHeight:1.5}}>
              Tip: if your business provides services, units may be hours or jobs. If you sell several different things, a unit is usually one average sale &mdash; the helpers under Average sale price and Average cost per unit will blend them for you.
            </div>
            <div style={{display:"flex",alignItems:"flex-start",gap:12,marginBottom:6}}>
                          </div>
            <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:6}}><input type="checkbox" id="chkMonthlyUnits" checked={!!gridChecks["monthlyUnits"]} onChange={function(){toggleGrid("monthlyUnits");}} style={{width:15,height:15,cursor:"pointer",accentColor:GREEN}}/><label htmlFor="chkMonthlyUnits" style={{fontSize:13,color:"#29384A",cursor:"pointer"}}>Enter monthly amounts</label></div>
            {gridChecks["monthlyUnits"]?(<div>
              <div key={"unitsGrid-"+avgSalesVer}><MonthGrid keyPrefix={"monthlyUnitsM"} storeKey={"monthlyUnits"} fdRef={fdRef} onUpdate={function(){refreshLive();saveToStorage();}} GREEN={GREEN} inp={inp} btnSm={btnSm}/></div>
              {/* Sales take time to build. A business that has not opened cannot
                  say "I will be at full capacity by month six" with a month-1
                  figure and a compounding growth rate - the rate has no ceiling
                  and puts its biggest jumps at the end of the year. This asks
                  the question the way an owner actually thinks about it: the
                  level I expect to reach, and how long it takes. */}
              {(function(){
                var f=fdRef.current;
                var full=parseFloat(cleanNum(String(f.rampFull||"")))||0;
                var lab={fontSize:12,color:"#5A6C7E",display:"block",marginBottom:3};
                var sm=Object.assign({},inp,{padding:"6px 8px",fontSize:13,lineHeight:"normal"});
                var bump=function(){setRampVer(function(v){return v+1;});};
                return (<div key={"ramp-"+rampVer} style={{marginTop:10,background:"#FCFCFA",border:"1px solid #E3E8F0",borderRadius:10,padding:"12px 13px"}}>
                  <div style={{fontSize:12.5,fontWeight:600,color:"#01236D",marginBottom:3}}>Sales take time to build</div>
                  <div style={{fontSize:12,color:"#5A6C7E",marginBottom:9,lineHeight:1.5}}>
                    {finDetail
                      ?"For a new product, site or market that has to build from nothing."
                      :"Your plan says the business is not trading yet, so month 1 is a slow month, not a typical one."}
                  </div>
                  <div style={{display:"flex",gap:10,flexWrap:"wrap",alignItems:"flex-end"}}>
                    <div style={{flex:"1 1 150px",minWidth:0}}>
                      <span style={lab}>{cap1(unitMany())+" a month once up to speed"}</span>
                      <input style={sm} defaultValue={f.rampFull||""} placeholder="e.g. 50"
                        onChange={function(e){fdRef.current.rampFull=e.target.value;saveToStorage();bump();}}/>
                    </div>
                    <div style={{flex:"0 1 128px",minWidth:0}}>
                      <span style={lab}>Up to speed by</span>
                      <select style={Object.assign({},sm,{cursor:"pointer"})} defaultValue={f.rampMonths||"6"}
                        onChange={function(e){fdRef.current.rampMonths=e.target.value;saveToStorage();bump();}}>
                        {[3,4,6,9,12].map(function(n){return <option key={n} value={String(n)}>{"month "+n}</option>;})}
                      </select>
                    </div>
                    <div style={{flex:"0 1 118px",minWidth:0}}>
                      <span style={lab}>Month 1 starts at</span>
                      <select style={Object.assign({},sm,{cursor:"pointer"})} defaultValue={f.rampStart||"20"}
                        onChange={function(e){fdRef.current.rampStart=e.target.value;saveToStorage();bump();}}>
                        {[0,10,20,30,40,50].map(function(n){return <option key={n} value={String(n)}>{n+"% of full"}</option>;})}
                      </select>
                    </div>
                    <div style={{flex:"0 1 142px",minWidth:0}}>
                      <span style={lab}>How it climbs</span>
                      <select style={Object.assign({},sm,{cursor:"pointer"})} defaultValue={f.rampCurve||"steady"}
                        onChange={function(e){fdRef.current.rampCurve=e.target.value;saveToStorage();bump();}}>
                        <option value="steady">Steady climb</option>
                        <option value="slow">Slow at first</option>
                      </select>
                    </div>
                    <button style={Object.assign({},btnSm,{fontSize:11,padding:"6px 10px"},
                        !full?{opacity:.5,cursor:"not-allowed"}:{})}
                      disabled={!full}
                      title={!full?"Enter the level you expect to reach first":""}
                      onClick={function(){applyUnitRamp();}}>Build the year</button>
                  </div>
                  <div style={{fontSize:12,color:"#5A6C7E",marginTop:8,lineHeight:1.5}}>
                    {full
                      ?("Fills the twelve months with a climb to "+Math.round(full).toLocaleString()+" "+unitMany()+
                        " a month by "+rampReachedLabel()+", then holds there. Every month stays editable, and you can put a season over the top of it below.")
                      :"Enter the level you expect to reach and it will fill the twelve months for you \u2014 climbing, then level."}
                  </div>
                </div>);
              })()}
              <div style={{display:"flex",gap:8,alignItems:"center",marginTop:10,flexWrap:"wrap"}}>
                <span style={{fontSize:13,color:"#29384A",flexShrink:0}}>Apply growth %</span>
                <input id="unitsGrowthInp" style={Object.assign({},inp,{width:52,textAlign:"right",padding:"5px 6px",fontSize:13,lineHeight:"normal"})} placeholder="e.g. 5"/>
                <button style={Object.assign({},btnSm,{fontSize:11,padding:"5px 10px"})} onClick={function(){
                  var pct=parseFloat(document.getElementById("unitsGrowthInp").value)||0;
                  if(!pct)return;
                  var cur=unitsGrid();
                  // Growth is a trend and seasonality is a shape, and the two have
                  // to be able to live together. Months that already differ are
                  // each lifted by the compounding factor for their position, so a
                  // December peak stays a December peak and grows. This button used
                  // to rebuild all twelve from month 1, which flattened any pattern
                  // the owner had typed - so growth and seasonality were a choice
                  // of one or the other.
                  var shaped=cur.some(function(v,n){return n>0&&v&&v!==cur[0];});
                  if(!shaped&&!cur[0])return;
                  var out=shaped
                    ? cur.map(function(v,n){return Math.round(v*Math.pow(1+pct/100,n));})
                    : Array.from({length:12},function(_,n){return Math.round(cur[0]*Math.pow(1+pct/100,n));});
                  for(var m=0;m<12;m++){fdRef.current["monthlyUnitsM"+(m+1)]=String(out[m]);}
                  fdRef.current.monthlyUnits=out.map(function(v,n){return "M"+(n+1)+":"+v;}).join(",");
                  refreshLive();saveToStorage();
                  setAvgSalesVer(function(v){return v+1;});
                }}>Apply growth %</button>
                <span style={{fontSize:11,color:"#5A6C7E",flex:"1 1 180px",minWidth:0,lineHeight:1.45}}>Compounds month on month. If your months already differ it lifts each one and keeps the pattern.</span>
              </div>
              {/* Seasonality. The grid has always been the only way to put a
                  quiet winter or a December peak into the forecast, and it took
                  twelve figures worked out by hand. These two helpers set the
                  shape and leave the annual total alone, because a busy month
                  is paid for by a quiet one. */}
              <div style={{display:"flex",gap:8,alignItems:"center",marginTop:8,flexWrap:"wrap"}}>
                <span style={{fontSize:13,color:"#29384A",flexShrink:0}}>Shape the year</span>
                <select style={Object.assign({},sel,{width:"auto",maxWidth:240,padding:"5px 8px",fontSize:13})}
                  value={seasPick} onChange={function(e){setSeasPick(e.target.value);}}>
                  <option value="">Choose a pattern</option>
                  {SEAS_SHAPES.map(function(sh){return <option key={sh.id} value={sh.id}>{sh.label}</option>;})}
                </select>
                <button style={Object.assign({},btnSm,{fontSize:11,padding:"5px 10px"},
                    (!seasPick||!unitsGridTotal())?{opacity:.5,cursor:"not-allowed"}:{})}
                  disabled={!seasPick||!unitsGridTotal()}
                  title={!unitsGridTotal()?"Enter your sales for at least one month first":""}
                  onClick={function(){
                    var sh=SEAS_SHAPES.filter(function(x){return x.id===seasPick;})[0];
                    if(sh){applyUnitShape(sh.w,!!sh.byPosition);track("sales_shape",{shape_kind:sh.id});}
                  }}>Apply shape</button>
                <span style={{fontSize:11,color:"#5A6C7E",flex:"1 1 180px",minWidth:0,lineHeight:1.45}}>Keeps your yearly total the same, changes which months it falls in, and keeps any build-up underneath it.</span>
              </div>
              <div style={{display:"flex",alignItems:"center",gap:8,marginTop:8,flexWrap:"wrap"}}>
                <button style={seasAiLoad?suggestBtnBusy:suggestBtn} disabled={seasAiLoad}
                  onClick={function(){suggestSeasonality();}}>
                  {seasAiLoad?busyLabel("Working on it\u2026"):"Suggest seasonality with AI"}
                </button>
                <span style={{fontSize:11,color:"#29384A",fontStyle:"italic",flex:"1 1 160px",minWidth:0,lineHeight:1.5}}>Remember to fact check AI suggestions and change any month you know better.</span>
              </div>
              {!!seasAi&&(
                <div style={{marginTop:8,background:"#EAF0F9",border:"1px solid #E3E8F0",borderRadius:6,padding:"12px 14px"}}>
                  {seasAi.error
                    ?<div style={{fontSize:13,color:"#B14A38",lineHeight:1.55}}>{seasAi.error}</div>
                    :(<div>
                        <div style={{fontSize:12.5,color:"#29384A",marginBottom:8,lineHeight:1.5}}>
                          Suggested shape &mdash; each month against an average month
                        </div>
                        <div style={{display:"grid",gridTemplateColumns:"repeat(12,1fr)",gap:3,alignItems:"end"}}>
                          {seasAi.w.map(function(v,i){
                            var mx=Math.max.apply(null,seasAi.w)||1;
                            return (<div key={i} style={{textAlign:"center"}}>
                              <div style={{fontSize:9,color:"#5A6C7E",marginBottom:2}}>{v.toFixed(1)}</div>
                              <div style={{height:Math.max(2,Math.round(38*v/mx)),
                                background:v>=1?"#01236D":"#A9BEDC",borderRadius:"2px 2px 0 0"}}/>
                              <div style={{fontSize:9,color:"#5A6C7E",marginTop:2}}>{seasAi.labels[i]}</div>
                            </div>);
                          })}
                        </div>
                        {!!seasAi.why&&<div style={{fontSize:12.5,color:"#5A6C7E",lineHeight:1.6,marginTop:8}}>{seasAi.why}</div>}
                        <div style={{marginTop:10,display:"flex",gap:8,alignItems:"center",flexWrap:"wrap"}}>
                          <button style={Object.assign({},suggestBtn,{background:"#01236D"},
                              !unitsGridTotal()?{opacity:.5,cursor:"not-allowed"}:{})}
                            disabled={!unitsGridTotal()}
                            title={!unitsGridTotal()?"Enter your sales for at least one month first":""}
                            onClick={function(){applyUnitShape(seasAi.w,true);track("sales_shape",{shape_kind:"ai"});setSeasAi(null);setSeasPick("");}}>Use this pattern</button>
                          <span style={{fontSize:11,color:"#5A6C7E",lineHeight:1.45}}>Your yearly total stays the same.</span>
                        </div>
                      </div>)}
                </div>
              )}
            </div>):(<div>
              <input key={"month1Units-"+avgSalesVer} style={inp} defaultValue={fdRef.current.month1Units||""} placeholder="e.g. 50" onChange={function(e){fdRef.current.month1Units=e.target.value;saveToStorage();refreshLive();}}/>
              {/* The forecast has always compounded unit growth on this path -
                  calcCashflow reads f.unitGrowth and multiplies month on month -
                  but there was nowhere to type it. "Apply growth %" lives inside
                  the monthly grid above, and on that path unitGrowth is ignored
                  entirely, so on the simple path growth could only ever be set
                  by the starting-figures helper: invisible once applied, and
                  impossible to change afterwards. */}
              {IncreaseRow("unitGrowth","Growth per month","% a month, compounding. Leave it blank for a flat forecast.")}
              {/* One figure and a growth rate give an evenly rising year, which
                  is wrong for anyone with a season. The monthly grid is where
                  that gets fixed, and nothing here used to say so. */}
              <div style={{fontSize:12,color:"#5A6C7E",marginTop:6,lineHeight:1.5}}>
                {finDetail?"Busy and quiet months? ":"Sales building up from nothing, or busy and quiet months? "}Tick <strong style={{fontWeight:600,color:"#29384A"}}>Enter monthly amounts</strong> above, where you can {finDetail?"":"set the level you expect to reach and how long it takes, and "}shape the season.
              </div>
            </div>)}
            {AnnualTotal({plain:true, value:sumLive(function(r){return r.units;})})}
            <FinWarn show={!!liveRows.length&&sumLive(function(r){return r.units;})===0}>
              No sales have been entered yet, so the forecast shows no revenue. Add your expected monthly sales units above.
            </FinWarn>
            {GoalApply({totalKey:"goalSalesTotal",applyKey:"goalSalesApply",monthlyKey:"goalSalesMonthly",label:"Add the extra",money:false,timing:true})}
            {SalesStack()}

            <div style={{marginBottom:14}}/>
            </>)}
            {fw("price")&&(<>
            <div style={{fontSize:13,fontWeight:500,color:"#01236D",marginBottom:4,display:"block"}}>{"Average price per "+unitOne()+" ("+(fdRef.current.currencySym||"$")+")"}</div>
            {AvgPriceHelper()}
            <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:6}}><input type="checkbox" id="chkAvgPrice" checked={!!gridChecks["avgPrice"]} onChange={function(){toggleGrid("avgPrice");}} style={{width:15,height:15,cursor:"pointer",accentColor:GREEN}}/><label htmlFor="chkAvgPrice" style={{fontSize:13,color:"#29384A",cursor:"pointer"}}>Enter monthly amounts</label></div>
            {gridChecks["avgPrice"]?<div key={"avgPriceGrid-"+avgSalesVer}><MonthGrid keyPrefix={"avgPriceM"} storeKey={"avgPrice"} fdRef={fdRef} onUpdate={function(){refreshLive();saveToStorage();}} GREEN={GREEN} inp={inp} btnSm={btnSm}/></div>:(<div>
              <input key={"avgPrice-"+avgSalesVer} style={inp} defaultValue={fdRef.current.avgPrice||""} placeholder="e.g. 49" onChange={function(e){fdRef.current.avgPrice=e.target.value;saveToStorage();refreshLive();}}/>
              {IncreaseRow("priceInc","Price increase per month","% a month, compounding. Leave it blank to hold your price all year.")}
            </div>)}
            <div style={{marginBottom:14}}/>
            </>)}
            {fw("cost")&&(<>
            <div style={{fontSize:13,fontWeight:500,color:"#01236D",marginBottom:4,display:"block"}}>{"Average cost per "+unitOne()+" ("+(fdRef.current.currencySym||"$")+")"}</div>
            <div style={{fontSize:13,color:"#29384A",background:"#EAF0F9",border:"1px solid #E3E8F0",borderRadius:6,padding:"7px 10px",marginBottom:8,lineHeight:1.5}}>{fdRef.current.sells==="services"
                ? "What it costs you to deliver one "+unitOne()+" \u2014 materials, subcontractors, anything you only pay for when you do the work. Leave it blank if there is nothing."
                : fdRef.current.sells==="products"
                ? "What it costs you to make or buy one "+unitOne()+", before any of your running costs."
                : "What one "+unitOne()+" costs you to make or deliver, before any of your running costs. Leave it blank if there is nothing."}</div>
            {AvgCostHelper()}
            <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:6}}><input type="checkbox" id="chkAvgCost" checked={!!gridChecks["avgCost"]} onChange={function(){toggleGrid("avgCost");}} style={{width:15,height:15,cursor:"pointer",accentColor:GREEN}}/><label htmlFor="chkAvgCost" style={{fontSize:13,color:"#29384A",cursor:"pointer"}}>Enter monthly amounts</label></div>
            {gridChecks["avgCost"]?<div key={"avgCostGrid-"+avgSalesVer}><MonthGrid keyPrefix={"avgCostM"} storeKey={"avgCost"} fdRef={fdRef} onUpdate={function(){refreshLive();saveToStorage();}} GREEN={GREEN} inp={inp} btnSm={btnSm}/></div>:(<div>
              <input key={"avgCost-"+avgSalesVer} style={inp} defaultValue={fdRef.current.avgCost||""} placeholder="e.g. 12" onChange={function(e){fdRef.current.avgCost=e.target.value;saveToStorage();refreshLive();}}/>
              {IncreaseRow("costInc","Cost increase per month","% a month, compounding. Leave it blank if your supplier prices hold.")}
            </div>)}
            <FinWarn show={lossMakingMonths().length>0}>
              Your cost per unit is the same as or higher than your sale price{lossMakingMonths().length<12?" in "+lossMakingMonths().length+" of the 12 months":""}, so each sale loses money before any expenses. Check the two figures above.
            </FinWarn>
            <div style={{marginBottom:14}}/>
            </>)}
            {fw("othrev")&&(<>
            <div style={{fontSize:13,fontWeight:500,color:"#01236D",marginBottom:4,display:"block"}}>Other money coming in ($)</div>
            <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:6}}><input type="checkbox" id="chkOtherRev" checked={!!gridChecks["otherRevenue"]} onChange={function(){toggleGrid("otherRevenue");}} style={{width:15,height:15,cursor:"pointer",accentColor:GREEN}}/><label htmlFor="chkOtherRev" style={{fontSize:13,color:"#29384A",cursor:"pointer"}}>Enter monthly amounts</label></div>
            {gridChecks["otherRevenue"]?<div key={"otherRevGrid-"+avgSalesVer}><MonthGrid keyPrefix={"otherRevM"} storeKey={"otherRevenue"} fdRef={fdRef} onUpdate={function(){refreshLive();saveToStorage();}} GREEN={GREEN} inp={inp} btnSm={btnSm}/></div>:<input key={"otherRev-"+avgSalesVer} style={inp} defaultValue={fdRef.current.otherRevenue||""} placeholder="e.g. 500 (grants, interest, rental income)" onChange={function(e){fdRef.current.otherRevenue=e.target.value;saveToStorage();refreshLive();}}/>}
            {AnnualTotal({value:sumLive(function(r){return r.revOther;})})}
            <div style={{marginBottom:14}}/>
                        </>)}
</FinSection></>)}
            {finVisible("tax")&&(<><FinSection plainTitle={finMode==="guided"} open={finIsOpen("tax")} onToggle={function(){finToggle("tax");}} title="3. Tax"
              hint={taxReg&&!((parseFloat(fdRef.current.taxRate)||0)>0)?"rate still needed":undefined}
              hintColor={taxReg&&!((parseFloat(fdRef.current.taxRate)||0)>0)?"#B14A38":undefined}>
            <div style={{display:"flex",alignItems:"center",gap:9,background:"#FCFCFA",border:"1px solid #E3E8F0",borderRadius:10,padding:"13px 14px"}}>
              <input type="checkbox" id="chkTaxReg" checked={taxReg} style={{width:17,height:17,cursor:"pointer",accentColor:GREEN,flexShrink:0}}
                onChange={function(e){
                  var v=e.target.checked;
                  setTaxReg(v);
                  fdRef.current.taxRegistered=v?"1":"";
                  saveToStorage();refreshLive();
                  // Section 3 is collapsed by default, so ticking this while it
                  // is shut would leave the rate unasked for and unnoticed.
                  if(v)setFinOpen(function(p){var n=Object.assign({},p);n.tax=true;return n;});
                }}/>
              <label htmlFor="chkTaxReg" style={{fontSize:15,color:"#29384A",cursor:"pointer",lineHeight:1.45}}>Are you registered for {taxLabel()}?</label>
            </div>
            {taxReg
              ?(<div style={{display:"flex",gap:9,alignItems:"flex-start",background:"#EAF0F9",border:"1px solid #E3E8F0",borderLeft:"4px solid #1B4FA8",borderRadius:6,padding:"11px 13px",marginTop:8}}>
                  <span style={{fontSize:14,color:"#29384A",lineHeight:1.55}}>
                    <strong style={{color:"#01236D"}}>All amounts entered should exclude {taxLabel()}.</strong> Enter your sales, costs and expenses at their tax-exclusive value. The tax itself is worked out separately from the rate and payment months you set below.
                  </span>
                </div>)
              :(<div style={{fontSize:13,color:"#5A6C7E",marginTop:6,lineHeight:1.5}}>
                  Tax on the products or services you sell &mdash; GST in New Zealand and Australia, VAT in the UK and Ireland, HST or GST in Canada. If you are registered, tick the box above.
                </div>)}
            <div style={{marginBottom:14}}/>

            {taxReg&&!((parseFloat(fdRef.current.taxRate)||0)>0)&&(
              <div style={{display:"flex",gap:9,alignItems:"flex-start",background:"#FDEEEB",border:"1px solid #F2CFC7",borderLeft:"4px solid #B14A38",borderRadius:6,padding:"11px 13px",marginBottom:12}}>
                <span style={{fontSize:14,color:"#B14A38",lineHeight:1.55}}>
                  <strong>You still need to enter your {taxLabel()} rate.</strong> You have said the business is registered, but without a rate no tax is being calculated and your forecast will overstate the cash you have. GST is 15% in New Zealand, 10% in Australia; VAT is 20% in the UK.
                </span>
              </div>
            )}
            {!taxReg&&(
              <div style={{fontSize:13,color:"#5A6C7E",background:"#FCFCFA",border:"1px solid #E3E8F0",borderLeft:"3px solid #1B4FA8",borderRadius:6,padding:"9px 12px",marginBottom:12,lineHeight:1.55}}>
                You have said you are not registered for {taxLabel()}, so nothing here applies and no tax is included in your forecast. Tick <strong style={{color:"#01236D"}}>Are you registered for {taxLabel()}?</strong> above to use it.
              </div>
            )}
            <div style={Object.assign({display:"flex",gap:16,alignItems:"flex-start",flexWrap:"wrap"},taxReg?{}:{opacity:0.45})}>
              <div style={{flex:"0 0 auto"}}>
                <div style={{fontSize:13,fontWeight:500,color:"#01236D",marginBottom:4,display:"block"}}>What is your tax called?</div>
                <select style={Object.assign({},sel,{width:170,marginBottom:14},taxReg?{}:{background:"#FCFCFA",cursor:"not-allowed"})} disabled={!taxReg} value={taxLabel()}
                  onChange={function(e){setTaxName(e.target.value);fdRef.current.taxName=e.target.value;saveToStorage();}}>
                  <option value="">Not sure / other</option>
                  {["GST","VAT","HST","Sales tax","Tax"].map(function(t){return <option key={t} value={t}>{t}</option>;})}
                </select>
                <div style={{fontSize:13,color:"#5A6C7E",marginTop:-8,marginBottom:14,lineHeight:1.5,maxWidth:420}}>
                  {taxName==="Sales tax"
                    ? "US sales tax is charged on your sales, with no credit for tax paid on what you buy. Prices are entered as advertised, before tax is added."
                    : "GST, VAT and HST are charged on the value you add, with credit for tax paid on what you buy. Prices are entered without the tax. Naming yours here makes the rest of the app use the right word."}
                </div>
                {(!taxName&&taxReg)&&(
                  <div style={{fontSize:13,lineHeight:1.55,color:"#7A5E18",background:"#FBF4E6",border:"1px solid #E8D6AC",borderRadius:6,padding:"10px 12px",marginTop:-4,marginBottom:14,maxWidth:460}}>
                    <strong>Please name your tax above.</strong> Until you do, the forecast treats it as a value-added tax like GST or VAT, with credit for tax paid on what you buy. If yours is US sales tax, that credit does not apply and the figures will understate what you owe.
                  </div>
                )}
                <div style={{fontSize:13,fontWeight:500,color:"#01236D",marginBottom:4,display:"block"}}>{taxLabel()} rate (%)</div>
                <span style={{fontSize:13,color:"#29384A",marginBottom:5,display:"block"}}>e.g. 15 for New Zealand, 10 for Australia, 20 for the UK</span>
                <input style={Object.assign({},inp,{width:120},taxReg?{}:{background:"#FCFCFA",cursor:"not-allowed"})} disabled={!taxReg} defaultValue={fdRef.current.taxRate||""} placeholder="e.g. 15" onChange={function(e){fdRef.current.taxRate=e.target.value;saveToStorage();refreshLive();}}/>
              </div>
              <div style={{flex:1,minWidth:200}}>
                <div style={{fontSize:13,fontWeight:500,color:"#01236D",marginBottom:4,display:"block"}}>Do you account for {taxLabel()} on a payments or an invoice basis?</div>
                <span style={{fontSize:12.5,color:"#5A6C7E",marginBottom:5,display:"block",lineHeight:1.5}}>
                  Payments basis means you account for it when the money moves, which most New Zealand businesses
                  under $2m of sales can choose. Invoice basis means it is due when you raise the invoice, whether
                  or not you have been paid.
                </span>
                <select style={Object.assign({},sel,{maxWidth:340,marginBottom:14},taxReg?{}:{background:"#FCFCFA",cursor:"not-allowed"})}
                  disabled={!taxReg} value={fdRef.current.gstBasis||"payments"}
                  onChange={function(e){fdRef.current.gstBasis=e.target.value;saveToStorage();refreshLive();}}>
                  <option value="payments">Payments basis &mdash; when the money moves</option>
                  <option value="invoice">Invoice basis &mdash; when the invoice is raised</option>
                </select>
                <div style={{fontSize:13,fontWeight:500,color:"#01236D",marginBottom:4,display:"block"}}>When do you pay your {taxLabel()}?</div>
                <div style={{display:"flex",gap:10,flexWrap:"wrap",marginBottom:8}}>
                  <select style={Object.assign({},sel,{flex:"1 1 200px",minWidth:0},taxReg?{}:{background:"#FCFCFA",cursor:"not-allowed"})}
                    disabled={!taxReg} value={taxSchedNow().freq}
                    onChange={function(e){ setTaxSchedule(e.target.value,taxSchedNow().first); }}>
                    <option value="monthly">Every month</option>
                    <option value="2">Every 2 months</option>
                    <option value="6">Every 6 months</option>
                    <option value="pick">Let me pick the months</option>
                  </select>
                  {(taxSchedNow().freq==="2"||taxSchedNow().freq==="6")&&(
                    <select style={Object.assign({},sel,{flex:"1 1 200px",minWidth:0},taxReg?{}:{background:"#FCFCFA",cursor:"not-allowed"})}
                      disabled={!taxReg} value={taxSchedNow().first}
                      onChange={function(e){ setTaxSchedule(taxSchedNow().freq,e.target.value); }}>
                      {Array.from({length:12},function(_,m){
                        return <option key={m} value={String(m+1)}>First payment in {shortMonthFor(m+1)}</option>;
                      })}
                    </select>
                  )}
                </div>
                <span style={{fontSize:12.5,color:"#5A6C7E",marginBottom:6,display:"block",lineHeight:1.5}}>
                  In New Zealand most businesses under $500,000 of sales file six-monthly and most others
                  two-monthly. Which months those fall in depends on the taxable period you are registered
                  for, so tell us the first one and the rest follow. Pick the months the payment actually
                  leaves your bank, not the months the period covers &mdash; a return for the first two
                  months is usually paid in the third.
                </span>
                {taxSchedNow().freq==="pick"&&(
                <div style={{display:"grid",gridTemplateColumns:"repeat(6,1fr)",gap:4,marginTop:4}}>
                  {Array.from({length:12},function(_,m){
                    var key="taxPayM"+(m+1);
                    return (<label key={m} style={{display:"flex",flexDirection:"column",alignItems:"center",gap:2,fontSize:11,color:"#29384A",cursor:taxReg?"pointer":"not-allowed",whiteSpace:"nowrap"}}>
                      <input type="checkbox" disabled={!taxReg} defaultChecked={!!fdRef.current[key]} onChange={function(e){
                        fdRef.current[key]=e.target.checked?"1":"";
                        saveToStorage();refreshLive();
                      }} style={{width:14,height:14,accentColor:GREEN,cursor:"pointer"}}/>
                      {shortMonthFor(m+1)}
                    </label>);
                  })}
                </div>
                )}
              </div>
            </div>
            {TaxMethodNote()}
            </FinSection></>)}
            {finVisible("inctax")&&(<><FinSection plainTitle={finMode==="guided"} open={finIsOpen("inctax")} onToggle={function(){finToggle("inctax");}} title="4. Income tax">
            <div style={{fontSize:13,fontWeight:500,color:"#01236D",marginBottom:4,display:"block"}}>What rate is your profit taxed at?</div>
            <span style={{fontSize:12.5,color:"#5A6C7E",marginBottom:6,display:"block",lineHeight:1.5}}>
              {incTaxSuggest().why} Leave it blank and no income tax is worked out at all.
            </span>
            <div style={{display:"flex",gap:10,alignItems:"center",flexWrap:"wrap",marginBottom:10}}>
              <input key={"incRate-"+avgSalesVer} style={Object.assign({},inp,{width:110})}
                defaultValue={fdRef.current.incTaxRate||""} placeholder={incTaxSuggest().rate||"e.g. 33"}
                onChange={function(e){fdRef.current.incTaxRate=e.target.value;saveToStorage();refreshLive();}}/>
              <span style={{fontSize:13,color:"#29384A"}}>% of profit</span>
              {incTaxSuggest().rate&&String(fdRef.current.incTaxRate||"").trim()!==incTaxSuggest().rate&&(
                <button style={Object.assign({},btnSm,{background:"#EAF0F9",border:"1px solid #D8E2F0",color:"#01236D"})}
                  onClick={function(){
                    fdRef.current.incTaxRate=incTaxSuggest().rate;
                    saveToStorage();refreshLive();setAvgSalesVer(function(v){return v+1;});
                  }}>Use {incTaxSuggest().rate}%</button>
              )}
            </div>
            <div style={{display:"flex",alignItems:"flex-start",gap:9,background:"#FCFCFA",border:"1px solid #E3E8F0",borderRadius:10,padding:"12px 14px",marginBottom:10}}>
              <input type="checkbox" id="chkTaxAside" checked={String(fdRef.current.incTaxAside||"")==="1"}
                style={{width:17,height:17,cursor:"pointer",accentColor:GREEN,flexShrink:0,marginTop:2}}
                onChange={function(e){
                  fdRef.current.incTaxAside=e.target.checked?"1":"";
                  saveToStorage();refreshLive();
                }}/>
              <label htmlFor="chkTaxAside" style={{fontSize:14,color:"#29384A",cursor:"pointer",lineHeight:1.5}}>
                <strong style={{color:"#01236D"}}>Set the tax aside each month.</strong> Moves it out of your
                balance as it is earned, so the cash on screen is what you can actually spend. It is a reserve,
                not a payment &mdash; when the bill falls due, enter the payment under Loans, Assets and Other.
              </label>
            </div>
            <div style={{fontSize:12.5,color:"#5A6C7E",lineHeight:1.5}}>
              This is an estimate on forecast profit, not a tax calculation. Taxable profit differs from
              accounting profit &mdash; IRD depreciation rates, entertainment, private use &mdash; and when
              the bill falls due depends on your balance date and whether you are a provisional taxpayer.
              A business in its first year often pays nothing within these twelve months. Your accountant
              is the authority on yours.
            </div>
            </FinSection></>)}
            {finVisible("other")&&(<><FinSection plainTitle={finMode==="guided"} open={finIsOpen("other")} onToggle={function(){finToggle("other");}} title="5. Money out" hint="your expenses">
            {taxNoteHere()&&TaxExclNote("other")}
            <div style={{marginBottom:14}}/>
            {fw("stockterms")&&(<>
            {/* Only the stock half closes off for a services business: who it
                buys from and when it pays them still matters. */}
            {(function(){
              var svc=(fdRef.current.sells||"")==="services";
              return (<div style={{marginBottom:14}}>
                <div style={{fontSize:13,fontWeight:500,color:svc?"#97A3B4":"#01236D",marginBottom:4,display:"block"}}>How much stock do you hold?</div>
                <span style={{fontSize:12.5,color:"#5A6C7E",marginBottom:5,display:"block",lineHeight:1.5}}>
                  {svc?"Not needed \u2014 you said the business sells services. What you pay suppliers is asked below.":
                       "Stock is paid for before it is sold, so holding it ties up cash. Leave it at none if you buy only what you have already sold, or if you sell your time."}
                </span>
                {(function(){
                  // Stock on hand at the start: what the business already holds,
                  // plus anything the funding is being spent on stock with. Both
                  // are on the shelf before month 1 trades.
                  var openSt=needOneOff(fdRef.current.openStock);
                  var fundSt=Math.round((oneOffSeries(fdRef.current.capOnStock)||[])[0]||0);
                  var startStock=Math.round(openSt+fundSt);
                  var m1Cogs=Math.round((((liveRows||[])[0])||{}).cogs||0);
                  var fundTot=Math.round(seriesTotal(oneOffSeries(fdRef.current.capOnStock))||0);
                  // Funding stock without saying how much cover to hold used to
                  // read as "None" when nothing had been chosen at all. The two
                  // are different answers and the forecast turns on which one
                  // they meant, so it is asked rather than assumed.
                  var stored=String(fdRef.current.stockMonths||"");
                  var mustChoose=(!svc&&fundTot>0&&stored==="");
                  var cur=svc?"0":(mustChoose?"":(stored||"0"));
                  var opts=[["0","None \u2014 I buy what I sell"],
                            ["0.5","About two weeks of sales"],
                            ["1","About a month of sales"],
                            ["2","About two months of sales"],
                            ["3","About three months of sales"]];
                  // A cover figure set from the opening stock will not be one of
                  // the five on the list, so it needs an entry of its own or the
                  // dropdown shows blank.
                  var matchVal=(startStock>0&&m1Cogs>0)?String(Math.round((startStock/m1Cogs)*10000)/10000):"";
                  if(cur&&!opts.some(function(o){return o[0]===cur;})){
                    opts.push([cur,"Enough to hold the stock you start with"]);
                  }
                  if(mustChoose)opts.unshift(["","\u2014 please choose \u2014"]);
                  function phrase(n){
                    if(!(n>0))return "none";
                    if(n<1)return "about "+Math.max(1,Math.round(n*4.33))+" weeks of sales";
                    var r=Math.round(n*10)/10;
                    return "about "+(r===1?"a month":r+" months")+" of sales";
                  }
                  var curN=parseFloat(cur)||0;
                  // What the forecast will actually carry, worked out the same
                  // way the forecast works it out: the cover decides the level,
                  // and stock bought out of the funding only decides what is on
                  // hand to begin with.
                  var held=Math.round(curN*m1Cogs);
                  // Shown whenever the business starts with stock, so the
                  // owner always sees what they are holding and what the cover
                  // they picked does to it. When the two already agree it
                  // confirms rather than offers.
                  var ask=(startStock>0&&m1Cogs>0);
                  var agreed=(held===startStock);
                  return (<>
                <select disabled={svc}
                  style={Object.assign({},sel,{maxWidth:340},svc?{background:"#F4F6FA",color:"#97A3B4",cursor:"not-allowed"}:{})}
                  value={cur}
                  onChange={function(e){fdRef.current.stockMonths=e.target.value;saveToStorage();refreshLive();}}>
                  {opts.map(function(o){return <option key={o[0]} value={o[0]}>{o[1]}</option>;})}
                </select>
                {mustChoose&&(
                  <div role="alert" style={{marginTop:9,background:"#FBF6EA",border:"1px solid #E8D6AC",
                    borderRadius:10,padding:"11px 13px",fontSize:13,color:"#7A5E18",lineHeight:1.55}}>
                    You are putting <strong>{fmt(fundTot)}</strong> of the funding into stock, so please choose
                    how much cover to hold. Pick <strong>None</strong> if you buy only what you have already
                    sold &mdash; the stock you start with then sells through and is not replaced.
                  </div>)}
                {ask&&!mustChoose&&(
                  <div style={{marginTop:9,background:"#FCFCFA",border:"1px solid #E3E8F0",
                    borderRadius:10,padding:"11px 13px",fontSize:13,color:"#29384A",lineHeight:1.55}}>
                    You start with <strong>{fmt(startStock)}</strong> of stock &mdash; {phrase(startStock/m1Cogs)}.
                    {agreed
                      ? <> The cover you have chosen holds exactly that, so the forecast carries
                          <strong> {fmt(startStock)}</strong> of stock right through the year.</>
                      : (held>startStock
                        ? <> Holding {phrase(curN)} builds that up to <strong>{fmt(held)}</strong>, and the
                            forecast carries {fmt(held)} from the end of month 1 on.</>
                        : (held>0
                          ? <> Holding {phrase(curN)} works that back to <strong>{fmt(held)}</strong> by the end of month 1,
                              and the forecast carries {fmt(held)} from there on.</>
                          : <> With no cover set, it is sold down and not replaced, so it runs to nil.</>))}
                    {!agreed&&(
                    <div style={{marginTop:8}}>
                      <button type="button"
                        onClick={function(){fdRef.current.stockMonths=matchVal;saveToStorage();refreshLive();
                          track("stock_cover_matched",{start_stock:startStock});}}
                        style={{background:"#FFF",border:"1px solid "+GREEN,color:GREEN,borderRadius:8,
                          padding:"7px 13px",fontSize:12.5,fontWeight:600,cursor:"pointer"}}>
                        Keep stock at {fmt(startStock)}
                      </button>
                    </div>)}
                  </div>)}
                  </>);
                })()}
              </div>);
            })()}
            {TermsRow({k:"payLag",label:"When do you pay your suppliers?",event:"purchase",
              help:"Applies to what you buy to sell \u2014 your cost of sales."})}
            <div style={{display:"flex",alignItems:"flex-start",gap:9,marginBottom:14,
              background:"#FCFCFA",border:"1px solid #E3E8F0",borderRadius:10,padding:"11px 13px"}}>
              <input type="checkbox" id="chkPayLagExp" style={{width:16,height:16,cursor:"pointer",accentColor:GREEN,flexShrink:0,marginTop:2}}
                checked={String(fdRef.current.payLagExp||"")==="1"}
                onChange={function(e){
                  fdRef.current.payLagExp=e.target.checked?"1":"";
                  saveToStorage();refreshLive();
                  setAvgSalesVer(function(v){return v+1;});
                }}/>
              <label htmlFor="chkPayLagExp" style={{fontSize:13,color:"#29384A",cursor:"pointer",lineHeight:1.5}}>
                Put my running costs on the same terms as well &mdash; rent, insurance, marketing and the rest.
                <span style={{color:"#5A6C7E"}}> Team and Contractors are always paid in the month, whatever this is set to,
                because people are paid when they work.</span>
              </label>
            </div>
            </>)}
            {fw("spend")&&(<>
            <div style={{fontSize:13,fontWeight:500,color:"#01236D",marginBottom:4,display:"block"}}>Monthly expenses{Andi("expenses")}</div>
          {AndiSays("expenses")}
            <span style={{fontSize:13,color:"#29384A",marginBottom:5,display:"block"}}>Do not include tax payments here - tax is calculated separately from the tax rate above.</span>
            <div style={{marginBottom:10}}>
              <button style={expAiLoad?suggestBtnBusy:suggestBtn} disabled={expAiLoad} onClick={function(){suggestExpenses();}}>
                {expAiLoad?busyLabel("Working on it\u2026"):"Suggest with AI"}
              </button>
              <span style={{fontSize:11,color:"#29384A",marginLeft:8,fontStyle:"italic"}}>Suggests all categories at once, including any people you may need.</span>
            </div>
            {ExpenseSuggestions()}
            {ExpVaryToggle()}
            <div style={{display:"flex",alignItems:"flex-start",gap:12,marginBottom:8}}>
                          </div>
            {expCats.filter(function(c){
              // Show a category if it has a value, its monthly grid is open, or
              // it is one of the common ones. The rest stay hidden until asked for.
              if(showAllExp)return true;
              if(revealedExp[c.id])return true;
              if(gridChecks[c.id])return true;
              return ["xAcct","xComms","xMkt","xOffice","xTeam"].indexOf(c.id)>=0;
            }).filter(function(c){ return c.id!=="xDepn"&&c.id!=="xInterest"; }).map(ExpRow)}
            <div style={{marginBottom:14}}/>
            <div style={{marginBottom:12}}>
              <button style={{fontFamily:"inherit",fontSize:13,fontWeight:600,color:"#01236D",background:"none",border:"1px dashed #D0B16F",borderRadius:6,padding:"7px 12px",cursor:"pointer"}} onClick={function(){setShowAllExp(function(v){return !v;});}}>
                {showAllExp?"Show fewer expense categories":"+ Show all "+expCats.length+" expense categories"}
              </button>
            </div>
            {GoalExpApply()}
            {ExpenseStack()}
                        </>)}
            {fw("depn")&&(<>
            <div style={{fontSize:13,fontWeight:500,color:"#01236D",marginBottom:4,display:"block"}}>Depreciation and interest{Andi("depreciation")}</div>
            {AndiSays("depreciation")}
            <span style={{fontSize:13,color:"#29384A",marginBottom:10,display:"block",lineHeight:1.5}}>
              Neither is money leaving the bank in the month it is charged, so the forecast
              treats them apart from your other costs. Leave them blank if they do not apply.
            </span>
            {ExpVaryToggle()}
            {["xDepn","xInterest"].map(function(id){
              var c=expCats.filter(function(x){return x.id===id;})[0];
              return c?ExpRow(c):null;
            })}
            <div style={{marginBottom:14}}/>
            </>)}
</FinSection></>)}
            {finVisible("tx")&&(<><FinSection plainTitle={finMode==="guided"} open={finIsOpen("tx")} onToggle={function(){finToggle("tx");}} title="6. Loans, Assets and Other" hint="money in and out">
            {taxNoteHere()&&TaxExclNote("tx","Asset and Other Transactions")}
            <div style={{fontSize:13,fontWeight:500,color:"#01236D",marginBottom:4,display:"block"}}>Other money in and out ($)</div>
            <span style={{fontSize:13,color:"#29384A",marginBottom:6,display:"block"}}>Regular monthly or one-off</span>
            <div style={{background:"#EAF0F9",border:"1px solid #E3E8F0",borderRadius:6,padding:"8px 11px",marginBottom:10,fontSize:13,color:"#29384A",lineHeight:1.55}}>
              <strong style={{color:"#01236D"}}>Which sign to use:</strong> enter money coming <strong>in</strong> as a <strong>positive</strong> number, and money going <strong>out</strong> as a <strong>negative</strong> number.<br/>
              e.g. a loan received is <strong>50000</strong>, a loan repayment is <strong>-2000</strong>.
            </div>
            {txCats.map(function(c){
              // Tax payments is derived from the Tax rate and payment months set
              // above - it is displayed read-only so it cannot drift from the
              // calculation. Use "Tax payments other" for anything manual.
              if(c.auto){
                // All three tax rows are derived, so all three are shown
                // read-only here. A business with no rate sees none of them.
                var taxTotal=liveRows.reduce(function(s,r){return s+(r.txDetail&&r.txDetail[c.id]||0);},0);
                if(!taxTotal)return null;
                var how=c.id==="txTaxColl"?("The "+taxLabel()+" part of money actually banked. Your return is based on what you invoiced, so if customers pay later you will owe "+taxLabel()+" you have not yet received — the difference is sitting in debtors")
                       :c.id==="txTaxCred"?("The "+taxLabel()+" part of what you actually paid out, on your tax-exclusive costs — claimed back through your return")
                       :c.id==="txNeedCap"?"From what you said you need to start or grow, put in as funding in month 1"
                       :c.id==="txDraw"?"From what you said you need to draw, taken out every month. Not an expense, so profit and the tax on it are unchanged"
                       :"From the Tax rate and payment months above";
                return (<div key={c.id} style={{marginBottom:10}}>
                  <div style={{fontSize:13,color:"#29384A",marginBottom:4,fontWeight:500}}>{txLabel(c,taxLabel())}<span style={{fontSize:11,color:"#5A6C7E",marginLeft:8,fontWeight:400}}>Auto-calculated — not editable</span></div>
                  <div style={Object.assign({},inp,{background:"#FCFCFA",color:"#5A6C7E",display:"flex",alignItems:"center",justifyContent:"space-between",gap:12,cursor:"not-allowed"})}>
                    <span style={{fontSize:13}}>{how}</span>
                    <span style={{fontSize:13,fontWeight:600,fontVariantNumeric:"tabular-nums",flexShrink:0}}>{fmt(taxTotal)}</span>
                  </div>
                </div>);
              }
              return (<div key={c.id} style={{marginBottom:10}}>
                <div style={{fontSize:13,color:"#29384A",marginBottom:4,fontWeight:500}}>{c.l}</div>
                {c.id==="txAsset"&&(function(){
                  // Asked only when something is being sold, because the two
                  // figures decide how the proceeds split between profit and
                  // capital, and how much depreciation comes back.
                  // What the sales fetched, not the netted cash row. Reading
                  // the cash row skipped any month whose purchases outweighed
                  // the sale, so a plan selling 3,000 a month while buying
                  // 52,000 of equipment in month 1 read as 33,000, not 36,000,
                  // and the capital portion below came out short by the same.
                  var sold=(liveRows||[]).reduce(function(a,r){
                    return a+Math.max(0,r.assetSold||0);},0);
                  if(!sold)return null;
                  var alloc=needOneOff(fdRef.current.saleAlloc);
                  var accum=needOneOff(fdRef.current.saleAccum);
                  var cost=alloc+accum;
                  var gain=(liveRows||[]).reduce(function(a,r){return a+(r.gainOnSale||0);},0);
                  var rev=(liveRows||[]).reduce(function(a,r){return a+(r.depnReversal||0);},0);
                  var above=Math.max(0,sold-cost);
                  var lbl={fontSize:12.5,fontWeight:500,color:"#01236D",marginBottom:4,display:"block"};
                  var set=function(k,v){fdRef.current[k]=v;saveToStorage();refreshLive();};
                  return (<div style={{marginTop:4,marginBottom:8,background:"#FCFCFA",border:"1px solid #E3E8F0",borderRadius:10,padding:"12px 13px"}}>
                    <div style={{fontSize:12.5,color:"#5A6C7E",marginBottom:9,lineHeight:1.5}}>
                      You are selling {fmt(sold)} of assets. Two things decide how that is treated.
                    </div>
                    <div style={{display:"flex",gap:10,flexWrap:"wrap"}}>
                      <div style={{flex:"1 1 200px",minWidth:0}}>
                        <div style={lbl}>What was this asset in your opening balance?</div>
                        <span style={{fontSize:12,color:"#5A6C7E",display:"block",marginBottom:3,lineHeight:1.45}}>
                          The part of what you own that is being sold &mdash; 15,000 of 30,000, say. If you bought it
                          during the year instead, what you paid for it.
                        </span>
                        <input style={inp} defaultValue={fdRef.current.saleAlloc||""} placeholder="e.g. 15,000"
                          onChange={function(e){set("saleAlloc",e.target.value);}}/>
                      </div>
                      <div style={{flex:"1 1 200px",minWidth:0}}>
                        <div style={lbl}>Depreciation already charged on it</div>
                        <span style={{fontSize:12,color:"#5A6C7E",display:"block",marginBottom:3,lineHeight:1.45}}>
                          Before this forecast started. Cost 20,000 less 5,000 of depreciation leaves the 15,000
                          above. Leave blank if it has never been depreciated.
                        </span>
                        <input style={inp} defaultValue={fdRef.current.saleAccum||""} placeholder="e.g. 5,000"
                          onChange={function(e){set("saleAccum",e.target.value);}}/>
                      </div>
                    </div>
                    {alloc>0&&(
                      <div style={{fontSize:12.5,color:"#29384A",marginTop:9,lineHeight:1.6,
                        background:"#EAF0F9",border:"1px solid #E3E8F0",borderRadius:6,padding:"9px 11px"}}>
                        Cost {fmt(cost)}, less {fmt(accum)} already depreciated, leaves {fmt(alloc)} on the books.
                        {gain>0?(" Selling for "+fmt(sold)+" recovers "+fmt(gain)+" of that depreciation, which goes into your profit and is taxed with it."):""}
                        {gain<0?(" Selling for "+fmt(sold)+" is "+fmt(-gain)+" below what it stands at on your books, so a loss of "+fmt(-gain)+" goes into your profit and reduces the tax on it."):""}
                        {above?(" The "+fmt(above)+" above cost is capital, so it stays in the cash rows and out of profit."):""}
                        {rev?(" The "+fmt(rev)+" of depreciation charged on it earlier in the year is reversed in the month of the sale, and none is charged on it after that."):""}
                      </div>
                    )}
                  </div>);
                })()}
                {c.id==="txAsset"&&(function(){
                  // The sale stands, because equipment was bought the same
                  // month for it to go against. Say so: the written down value
                  // entered for it describes something owned before the
                  // forecast began, so the two do not usually belong together.
                  var onNew=(liveRows||[]).reduce(function(a,r){return a+(r.assetSoldOnNew||0);},0);
                  if(!onNew)return null;
                  var firstNew=(liveRows||[]).filter(function(r){return (r.assetSoldOnNew||0)>0;})[0];
                  return (
                    <div style={{background:"#FBF4E6",border:"1px solid #E8D6AC",borderRadius:6,
                      padding:"7px 10px",marginBottom:6,fontSize:12.5,color:"#7A5E18",lineHeight:1.5}}>
                      The business owned nothing at the start of {firstNew?firstNew.month:"that month"}, so this
                      sale of {fmt(onNew)} is going through against equipment bought in the same month. That is
                      fine if you are replacing something and selling what it replaced. If you meant to sell
                      something the business already owned, enter it under
                      <strong> Where you are today</strong> so the forecast depreciates it from the start.
                    </div>
                  );
                })()}
                {c.id==="txAsset"&&(function(){
                  var over=(liveRows||[]).reduce(function(a,r){return a+(r.assetOverSell||0);},0);
                  if(!over)return null;
                  var first=(liveRows||[]).filter(function(r){return (r.assetOverSell||0)>0;})[0];
                  return (
                    <div style={{background:"#FBF4E6",border:"1px solid #E8D6AC",borderRadius:6,
                      padding:"7px 10px",marginBottom:6,fontSize:12.5,color:"#7A5E18",lineHeight:1.5}}>
                      There is nothing on the books to sell in {first?first.month:"that month"}, so {fmt(over)} of
                      what you entered here has been left out of the forecast. Enter what the business owns under
                      <strong> Where you are today</strong>, or buy it here first as a negative amount.
                    </div>
                  );
                })()}
                {c.id==="txLoan"&&(function(){
                  // A repayment with no loan behind it is left out of the
                  // forecast, so say so rather than quietly dropping it.
                  var over=(liveRows||[]).reduce(function(a,r){return a+(r.loanOverRepay||0);},0);
                  if(!over)return null;
                  var first=(liveRows||[]).filter(function(r){return (r.loanOverRepay||0)>0;})[0];
                  return (
                    <div style={{background:"#FBF4E6",border:"1px solid #E8D6AC",borderRadius:6,
                      padding:"7px 10px",marginBottom:6,fontSize:12.5,color:"#7A5E18",lineHeight:1.5}}>
                      There is no loan left to repay in {first?first.month:"that month"}, so {fmt(over)} of what
                      you entered here has been left out of the forecast. A repayment only reduces a loan the
                      plan knows about &mdash; enter the loan as a positive amount in this row, or under
                      <strong> Where you are today</strong> if you already owe it.
                    </div>
                  );
                })()}
                {(c.id==="txLoan"||c.id==="txAsset")&&(function(){
                  // These two rows now carry worked-out amounts as well as
                  // anything typed here, so say so rather than letting
                  // someone enter the same thing twice.
                  var f=fdRef.current;
                  var tot=seriesTotal(oneOffSeries(f.needCapital));
                  var src=String(f.capSource||"own");
                  var loanPart=src==="loan"?tot:(src==="part"?seriesTotal(oneOffSeries(f.capLoan)):0);
                  var gear=seriesTotal(oneOffSeries(f.capOnAssets));
                  var msg=null;
                  if(c.id==="txLoan"&&loanPart>0){
                    var pay=Math.round(Math.abs(sumLive(function(r){return (r.txDetail&&r.txDetail.txLoan)||0;}))) ;
                    msg=f.capYears
                      ? "The repayment on your "+fmt(loanPart)+" funding loan is already in this row, worked out from the rate and term you gave. Add only other loans here."
                      : "Your "+fmt(loanPart)+" funding loan is already counted as money in. Set how long it runs back in step 1 and the repayment appears here on its own.";
                  }
                  if(c.id==="txAsset"&&gear>0){
                    msg="The "+fmt(gear)+" of equipment bought with your funding is already in this row, going out in month 1. Add only other purchases and sales here.";
                  }
                  if(!msg)return null;
                  return (
                    <div style={{background:"#FBF4E6",border:"1px solid #E8D6AC",borderRadius:6,
                      padding:"7px 10px",marginBottom:6,fontSize:12.5,color:"#7A5E18",lineHeight:1.5}}>{msg}</div>
                  );
                })()}
                {c.id==="txOther"&&(function(){
                  var already=[];
                  var dr=Math.round(needMonthly(fdRef.current.needIncome));
                  var cap=Math.round(needOneOff(fdRef.current.needCapital));
                  if(dr)already.push("drawings of "+fmt(dr)+" a month");
                  if(cap)already.push("funding of "+fmt(cap)+" put in at the start");
                  if(!already.length)return null;
                  var many=already.length>1||!!dr;
                  return (
                    <div style={{background:"#FBF4E6",border:"1px solid #E8D6AC",borderRadius:6,
                      padding:"7px 10px",marginBottom:6,fontSize:12.5,color:"#7A5E18",lineHeight:1.5}}>
                      Your {already.join(" and ")} {many?"are":"is"} already in the rows above,
                      from what you told us earlier. Entering {many?"them":"it"} here as well would
                      count {many?"them":"it"} twice.
                    </div>
                  );
                })()}
                <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:4}}><input type="checkbox" id={"chk_"+c.id} checked={!!gridChecks[c.id]} onChange={function(){toggleGrid(c.id);}} style={{width:14,height:14,cursor:"pointer",accentColor:GREEN}}/><label htmlFor={"chk_"+c.id} style={{fontSize:13,color:"#29384A",cursor:"pointer"}}>Enter monthly amounts</label></div>
                {gridChecks[c.id]?<MonthGrid keyPrefix={c.id+"M"} storeKey={c.id} fdRef={fdRef} onUpdate={function(){saveToStorage();refreshLive();}} GREEN={GREEN} inp={inp} btnSm={btnSm}/>:<input style={inp} defaultValue={fdRef.current[c.id]||""} placeholder={c.ph||"e.g. 500"} onChange={function(e){fdRef.current[c.id]=e.target.value;saveToStorage();refreshLive();}}/>}
                {AnnualTotal({value:sumLive(function(r){return r.txDetail&&r.txDetail[c.id];})})}
              </div>);
            })}
            </FinSection></>)}
            {finVisible("notes")&&(<><FinSection plainTitle={finMode==="guided"} open={finIsOpen("notes")} onToggle={function(){finToggle("notes");}} title="7. Anything else">
            <div style={{marginBottom:14}}/>
            <div style={{fontSize:13,fontWeight:500,color:"#01236D",marginBottom:4,display:"block"}}>Anything else?</div>
            <textarea rows={1} ref={growRef} onInput={growOn} key="extra5" style={ta(2)} defaultValue={fdRef.current["extra5"]||""} placeholder="Optional..." onChange={function(e){fdRef.current["extra5"]=e.target.value;saveToStorage();}}/>
                      </FinSection></>)}
          </>)}
          {s5key==="cashflow"&&<div>
            <div style={{marginBottom:12}}>{FinSummary()}</div>
            <CfTable rows={liveRows}/>
            <div style={{display:"flex",alignItems:"center",gap:12,flexWrap:"wrap",marginTop:26,paddingTop:22,borderTop:"1px solid #E3E8F0"}}>
              <span style={{fontSize:13.5,color:"#7A5E18",lineHeight:1.55,flex:"1 1 340px",
                background:"#FBF4E6",border:"1px solid #E8D6AC",borderRadius:8,padding:"10px 12px"}}>
                <strong style={{color:"#7A5E18"}}>The closing balance is not the whole position.</strong>{" "}
                {(function(){
                  // Once a rate has been set the forecast does carry a tax
                  // charge, so the warning has to change with it - and it
                  // matters whether the money was actually set aside.
                  var itTot=(liveRows||[]).reduce(function(s,r){return s+(r.incomeTax||0);},0);
                  var itRate=parseFloat(fdRef.current.incTaxRate||0)||0;
                  var itAside=String(fdRef.current.incTaxAside||"")==="1";
                  if(!itTot)return <span>No income tax has been worked out on your profit, so the closing balance makes no allowance for paying it.</span>;
                  if(itAside)return <span>Income tax of about <strong style={{color:"#7A5E18"}}>{fmt(itTot)}</strong> is estimated at {itRate}% and set aside each month, so the closing balance already allows for paying it.</span>;
                  return <span>Income tax of about <strong style={{color:"#7A5E18"}}>{fmt(itTot)}</strong> is estimated at {itRate}%, but it is not taken out of the bank in this forecast, so the closing balance makes no allowance for paying it.</span>;
                })()}{" "}
                {(function(){
                  // The tax rows are in the forecast, but a balance can be left
                  // sitting in the bank at year end - received from customers and
                  // not yet remitted, or paid to suppliers and not yet reclaimed.
                  // Either way the closing cash is not all the business's own.
                  if(!taxReg)return null;
                  // The tax account itself, which starts at whatever was owing
                  // on day one rather than at nil.
                  var last=(liveRows||[])[liveRows.length-1]||{};
                  var owing=Math.round(last.taxBal||0);
                  if(owing>0)return <span>The closing balance also still holds about <strong style={{color:"#7A5E18"}}>{fmt(owing)}</strong> of {taxLabel()} owing and not yet paid &mdash; that is not your money.</span>;
                  if(owing<0)return <span>Your {taxLabel()} position at the end of the year is about <strong style={{color:"#7A5E18"}}>{fmt(Math.abs(owing))}</strong> owed back to you, which is in the closing balance only once it is refunded.</span>;
                  return <span>Your {taxLabel()} is paid up to the end of the year in this forecast.</span>;
                })()}{" "}
                {(function(){
                  var last=(liveRows||[])[liveRows.length-1]||{};
                  var owed=Math.round(last.debtorsBal||0), owing=Math.round(last.creditorsBal||0);
                  if(!owed&&!owing)return null;
                  // Shown as the amount that will actually move through the
                  // bank, so the tax is added back on the way out.
                  var g=1+(taxReg?(parseFloat(fdRef.current.taxRate)||0)/100:0);
                  var owedG=Math.round(owed*g), owingG=Math.round(owing*(salesTaxMode()?1:g));
                  return (<span><br/><br/>
                    <strong style={{color:"#7A5E18"}}>And the year does not end square.</strong>{" "}
                    {owedG?("Customers still owe you about "+fmt(owedG)+", which is not in the closing balance until they pay."):""}
                    {owedG&&owingG?" ":""}
                    {owingG?("You still owe suppliers about "+fmt(owingG)+", which has to come out of it."):""}
                  </span>);
                })()}{" "}
                Set money aside, and talk to your accountant about what you are likely to owe and when.
              </span>
              <button style={{fontFamily:"inherit",fontSize:16,fontWeight:700,padding:"14px 34px",borderRadius:10,
                border:"none",background:"#01236D",color:"#fff",cursor:"pointer"}}
                onClick={function(){setShowDirection(true);setShowOutput(false);window.scrollTo(0,0);}}>
                Review your plan <span style={{fontSize:18,lineHeight:1}}>&rarr;</span>
              </button>
            </div>
          </div>}
          {s5key==="graphs"&&<CfCharts rows={liveRows} expCatsData={expCats}/>}
          {s5key==="healthcheck"&&HealthCheck()}
          {s5key==="whatif"&&<WhatIf liveRows={liveRows} wiRev={wiRev} wiExp={wiExp} wiCos={wiCos} setWiRev={setWiRev} setWiExp={setWiExp} setWiCos={setWiCos} onBreakeven={suggestBreakeven} bkLoading={bkLoading} bkText={bkText} onClearBreakeven={function(){setBkText("");}} suggestBtn={suggestBtn} suggestBtnBusy={suggestBtnBusy} busyLabel={busyLabel} enteredPrice={enteredAvg("avgPrice")} enteredCost={enteredAvg("avgCost")} inp={inp} sel={sel} recalc={function(ov){return calcCashflow(Object.assign({},fdRef.current,ov));}} unitOne={unitOne}/>}
        </>
      );}},
  ];

  // One progress bar for both the step screens and the Summary. It used to be
  // duplicated, and the Summary copy was left behind on an older flat design -
  // same five labels, different presentation, and a tick on every step whether
  // it was finished or not.
  //
  // Pass the index of the step being edited, or stepDefs.length from Summary,
  // where every step is behind the user.
  function StepNav(current){
    var names=STEP_LABELS;
    return (
      <div style={{display:"flex",alignItems:"flex-start",gap:0,marginBottom:26,overflowX:"auto"}}>
        {stepDefs.map(function(s,i){
          var active=i===current;
          var done=i<current;
          var dotBg=(active||done)?"#01236D":"#F1F3F5";
          var dotFg=(active||done)?"#fff":"#5A6C7E";
          return (
            <button key={i} onClick={function(){setShowDirection(false);setStepAndSave(i);}}
              style={{flex:1,minWidth:66,border:"none",background:"none",cursor:"pointer",padding:0,fontFamily:"inherit",display:"flex",flexDirection:"column",alignItems:"center",gap:7}}>
              <div style={{display:"flex",alignItems:"center",width:"100%"}}>
                <div style={{flex:1,height:3,borderRadius:2,background:i===0?"transparent":((done||active)?"#01236D":"#E3E8F0")}}/>
                <div style={{width:30,height:30,borderRadius:"50%",background:dotBg,color:dotFg,fontSize:13,fontWeight:700,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,boxShadow:active?"0 0 0 4px rgba(1,35,109,0.12)":"none"}}>{done?"\u2713":(i+1)}</div>
                <div style={{flex:1,height:3,borderRadius:2,background:i===stepDefs.length-1?"transparent":(active?"#D0B16F":done?"#01236D":"#E3E8F0")}}/>
              </div>
              <span style={{fontSize:12,fontWeight:active?700:600,color:(active||done)?"#01236D":"#5A6C7E",whiteSpace:"nowrap"}}>{names[i]||s.label}</span>
            </button>
          );
        })}
      </div>
    );
  }

  // Every screen uses the same width so nothing shifts as you move through the
  // app. 1080px lets the cashflow table (~916px) fit without sideways scrolling.
  // maxWidth only bites above the limit, so narrow devices are unaffected.
  var appStyle={fontFamily:"system-ui,sans-serif",maxWidth:1080,margin:"0 auto",padding:16};
  var cardStyle={background:"#fff",borderRadius:12,padding:"28px 26px",boxShadow:"0 1px 2px rgba(41,56,74,0.06),0 6px 20px rgba(41,56,74,0.07)",marginBottom:16};

  if(showDirection&&!showOutput){
    var f=fdRef.current;
    return (
      <div style={appStyle}>
        <div style={{display:"flex",alignItems:"center",gap:14,marginBottom:22,flexWrap:"wrap",background:"#fff",borderBottom:"2px solid #D0B16F",borderRadius:0,padding:"14px 4px 16px"}}>
          <img src={LOGO_SRC} style={{width:46,height:46,objectFit:"contain"}} alt="Logo"/>
          <span style={{fontWeight:800,color:"#01236D",fontSize:22,letterSpacing:"-0.01em",marginRight:8,borderBottom:"3px solid #D0B16F",paddingBottom:3,lineHeight:1.1}}>B-PlanDIY</span>
          <span style={{display:"inline-flex",flexWrap:"wrap",gap:8,rowGap:8,paddingLeft:14,marginLeft:6,borderLeft:"1px solid #E3E8F0"}}>{AiAccessPill()}{BackupButtons()}</span>
          <span style={{marginLeft:"auto"}}/>{HelpChip()}
          {[
            {label:"Summary",action:function(){setShowDirection(true);setShowOutput(false);}},
            {label:"Cashflow",action:function(){setShowDirection(false);setStepAndSave(4);setTimeout(function(){setPreviewTab("cashflow");},50);}},
          ].map(function(item){return <button key={item.label} onClick={item.action} style={Object.assign({fontFamily:"inherit",fontSize:14,fontWeight:700,padding:"11px 20px",borderRadius:10,cursor:"pointer",whiteSpace:"nowrap"}, {background:"#01236D",color:"#fff",border:"1px solid #01236D"})}>{item.label}</button>;})}
        </div>
        {BackupHelp()}{HelpCentre()}{StorageWarnings()}
        <div style={cardStyle}>
          {StepNav(stepDefs.length)}
          <div style={{fontSize:11,fontWeight:700,color:"#5A6C7E",letterSpacing:"0.09em",textTransform:"uppercase",marginBottom:8}}>Summary</div>
          <div style={{fontSize:26,fontWeight:800,color:"#01236D",marginBottom:10,lineHeight:1.2,letterSpacing:"-0.01em"}}>Business Direction<div style={{width:56,height:3,background:"#D0B16F",borderRadius:2,marginTop:9}}/></div>
          <div style={{fontSize:15,color:"#5A6C7E",marginBottom:20,lineHeight:1.6}}>Here is a summary of the key information for your business.</div>
          <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:20}}>
            <button style={{fontFamily:"inherit",fontSize:15,fontWeight:600,padding:"11px 20px",borderRadius:10,border:"1px solid #E3E8F0",background:"#fff",color:"#29384A",cursor:"pointer"}} onClick={function(){setShowDirection(false);}}>&larr; Back</button>
            <button style={{fontFamily:"inherit",fontSize:15,fontWeight:700,padding:"12px 26px",borderRadius:10,border:"none",background:"#01236D",color:"#fff",cursor:"pointer",marginLeft:"auto",display:"inline-flex",alignItems:"center",gap:10}} onClick={function(){generatePlan();setShowOutput(true);setShowDirection(false);}}>Generate Business Plan <span style={{fontSize:18,lineHeight:1}}>&rarr;</span></button>
          </div>
          {[
            {label:"Vision",val:f.vision},
            {label:"Position Statement",val:f.position},
            {label:"Values",val:f.values},
            {label:"Target Customer/Market",val:f.targetCust},
            {label:"Target Market Opportunity",val:f.marketSize},
            {label:"Main Competitors",val:f.competitors},
            {label:"Competitive Advantage",val:f.advantage},
          ].map(function(item){return (
            <div key={item.label} style={{marginBottom:14}}>
              <div style={{fontSize:13,fontWeight:700,color:"#01236D",textTransform:"uppercase",letterSpacing:"0.05em",marginBottom:4}}>{item.label}</div>
              <div style={{background:"#FCFCFA",border:"1px solid #E3E8F0",borderRadius:6,padding:"10px 12px",fontSize:15,color:item.val?"#29384A":"#5A6C7E",minHeight:36,whiteSpace:"pre-wrap"}}>{item.val||"Not yet completed"}</div>
            </div>
          );})}
          <div style={{marginBottom:14}}>
            <div style={{fontSize:13,fontWeight:700,color:"#01236D",textTransform:"uppercase",letterSpacing:"0.05em",marginBottom:4}}>Goals</div>
            <div style={{background:"#FCFCFA",border:"1px solid #E3E8F0",borderRadius:6,padding:"10px 12px",fontSize:15,color:"#29384A",minHeight:36}}>
              {Array.from({length:6},function(_,i){var g=f["goal"+(i+1)];return g?<div key={i} style={{marginBottom:4}}><strong>{i+1}.</strong> {g}</div>:null;}).filter(Boolean).length>0
                ?Array.from({length:6},function(_,i){var g=f["goal"+(i+1)];return g?<div key={i} style={{marginBottom:4}}><strong>{i+1}.</strong> {g}</div>:null;})
                :<span style={{color:"#5A6C7E"}}>Not yet completed</span>}
            </div>
          </div>
          <div style={{marginBottom:20}}>
            <div style={{fontSize:13,fontWeight:700,color:"#01236D",textTransform:"uppercase",letterSpacing:"0.05em",marginBottom:4}}>How Going to Achieve Goals</div>
            <div style={{background:"#FCFCFA",border:"1px solid #E3E8F0",borderRadius:6,padding:"10px 12px",fontSize:15,color:"#29384A",minHeight:36}}>
              {Array.from({length:6},function(_,i){
                var g=f["goal"+(i+1)],h=f["goalHow"+(i+1)],r=f["goalRes"+(i+1)];
                return g?<div key={i} style={{marginBottom:10}}>
                  <div style={{fontWeight:600}}>{i+1}. {g}</div>
                  {h&&<div style={{marginLeft:12,color:"#29384A"}}><span style={{color:"#5A6C7E"}}>How:</span> {h}</div>}
                  {r&&<div style={{marginLeft:12,color:"#29384A"}}><span style={{color:"#5A6C7E"}}>Resources:</span> {r}</div>}
                </div>:null;
              }).filter(Boolean).length>0
                ?Array.from({length:6},function(_,i){
                  var g=f["goal"+(i+1)],h=f["goalHow"+(i+1)],r=f["goalRes"+(i+1)];
                  return g?<div key={i} style={{marginBottom:10}}>
                    <div style={{fontWeight:600}}>{i+1}. {g}</div>
                    {h&&<div style={{marginLeft:12}}><span style={{color:"#5A6C7E"}}>How:</span> {h}</div>}
                    {r&&<div style={{marginLeft:12}}><span style={{color:"#5A6C7E"}}>Resources:</span> {r}</div>}
                  </div>:null;
                })
                :<span style={{color:"#5A6C7E"}}>Not yet completed</span>}
            </div>
          </div>
          <div style={{display:"flex",gap:10,alignItems:"center",marginTop:32,paddingTop:24,borderTop:"1px solid #E3E8F0"}}>
            <button style={{fontFamily:"inherit",fontSize:15,fontWeight:600,padding:"13px 22px",borderRadius:10,border:"1px solid #E3E8F0",background:"#fff",color:"#29384A",cursor:"pointer"}} onClick={function(){setShowDirection(false);}}>&larr; Back</button>
            <button style={{fontFamily:"inherit",fontSize:16,fontWeight:700,padding:"14px 34px",borderRadius:10,border:"none",background:"#01236D",color:"#fff",cursor:"pointer",marginLeft:"auto",display:"inline-flex",alignItems:"center",gap:10}} onClick={function(){generatePlan();setShowOutput(true);setShowDirection(false);}}>Generate Business Plan <span style={{fontSize:18,lineHeight:1}}>&rarr;</span></button>
          </div>
        </div>
        <AppFooter/>
      </div>
    );
  }

  if(showOutput){
    return (
      <div style={appStyle}>
        <div style={{display:"flex",flexWrap:"wrap",gap:10,rowGap:10,marginBottom:12}}>
          <button style={Object.assign({},btnSm,{background:"#01236D",color:"#fff",border:"none"})} onClick={function(){setShowOutput(false);setStepAndSave(4);}}>← Edit</button>
          {!loading&&<button style={{fontFamily:"inherit",fontSize:13,fontWeight:600,padding:"9px 18px",borderRadius:6,border:"none",background:"#01236D",color:"#fff",cursor:"pointer"}} onClick={function(){generateWordDoc();}}>Download Word (.docx)</button>}
          <span style={{marginLeft:"auto"}}/>{HelpChip()}{AiAccessPill()}{BackupButtons()}
        </div>
        {BackupHelp()}{HelpCentre()}{StorageWarnings()}
        {/* Only alongside the buttons it describes. While the plan is still
            being written there is nothing to download, and the note read as
            a comment on the empty box below it. */}
        {!loading&&NotABackupNote()}
        {!loading&&!!planHtml&&BrandingPanel()}
        <div style={cardStyle}>
          {tab==="plan"&&(
            <div>
              {loading&&<div style={{textAlign:"center",padding:"40px 16px",color:"#5A6C7E",fontSize:15}}>{loadMsg}</div>}
              {!loading&&!planHtml&&<div style={{textAlign:"center",padding:"40px 16px",color:"#5A6C7E",fontSize:15}}><button style={Object.assign({},btnSm,{background:"#01236D",color:"#fff",border:"none",fontSize:15,padding:"10px 20px"})} onClick={generatePlan}>Generate Business Plan</button></div>}
              {planHtml&&<div style={{overflowX:"auto",pointerEvents:"none",maxWidth:780,marginLeft:"auto",marginRight:"auto"}} dangerouslySetInnerHTML={{__html:planHtml}}/>}
              {planHtml&&liveRows&&liveRows.length>0&&(
                <div style={{marginTop:8}}>
                  <CfCharts rows={liveRows} expCatsData={expCats}/>
                </div>
              )}
              {planHtml&&liveRows&&liveRows.length>0&&(
                <div style={{marginTop:32,borderTop:"2px solid #EAF0F9",paddingTop:24}}>
                  <h2 style={{fontSize:18,fontWeight:700,color:"#01236D",marginBottom:16}}>12-Month Cashflow Forecast</h2>
                  <CfTable rows={liveRows}/>
                </div>
              )}
            </div>
          )}
          {tab==="cashflow"&&(
            <div>
              <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",gap:12,marginBottom:20}}>
                <img src={LOGO_SRC} style={{width:44,height:44,objectFit:"contain"}} alt="Logo"/>
                <button style={{fontFamily:"inherit",fontSize:13,fontWeight:600,padding:"9px 18px",borderRadius:6,border:"none",background:"#01236D",color:"#fff",cursor:"pointer"}} onClick={function(){downloadCashflowExcel();}}>Download Excel (.xlsx)</button>
              </div>
        <div style={{display:"flex",gap:5,marginBottom:22}}>
                {["table","preview"].map(function(t){return <button key={t} style={{flex:1,height:4,borderRadius:2,background:previewTab===t?"#D0B16F":"#E3E8F0",border:"none",cursor:"pointer"}} onClick={function(){setPreviewTab(t);}}/>;}) }
              </div>
              {previewTab==="table"&&<CfTable rows={liveRows}/>}
            </div>
          )}
          {tab==="graphs"&&<CfCharts rows={liveRows} expCatsData={expCats}/>}
        </div>
        {showPrint&&(
          <div style={{position:"fixed",top:0,left:0,right:0,bottom:0,background:"rgba(0,0,0,0.5)",zIndex:1000,overflow:"auto"}}>
            <div style={{background:"#fff",maxWidth:860,margin:"20px auto",borderRadius:12,padding:"32px 28px"}}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:20}}>
                <button style={Object.assign({},btnSm,{background:"#01236D",color:"#fff",border:"none"})} onClick={function(){window.print();}}>Print / Save as PDF</button>
                <button style={btnSm} onClick={function(){setShowPrint(false);}}>✕ Close</button>
              </div>
              <div style={{textAlign:"center",paddingBottom:24,marginBottom:24,borderBottom:"2px solid #EAF0F9"}}>
                <div style={{fontSize:26,fontWeight:800,color:"#01236D",marginBottom:8}}>{fdRef.current.bizName||"Business Plan"}</div>
                <div style={{fontSize:15,fontWeight:600,color:"#5A6C7E",marginBottom:6}}>Business Plan and Cashflow Forecast</div>
                <div style={{fontSize:13,color:"#5A6C7E"}}>{fmtDate(new Date().toISOString().slice(0,10))}</div>
              </div>
              {planHtml&&<div style={{overflowX:"auto",pointerEvents:"none",maxWidth:780,marginLeft:"auto",marginRight:"auto"}} dangerouslySetInnerHTML={{__html:planHtml}}/>}
            </div>
          </div>
        )}
      </div>
    );
  }
  var currentStep=stepDefs[step];
  return (
    <div style={appStyle}>
      <div style={{display:"flex",alignItems:"center",gap:14,marginBottom:22,flexWrap:"wrap",background:"#fff",borderBottom:"2px solid #D0B16F",borderRadius:0,padding:"14px 4px 16px"}}>
        <img src={LOGO_SRC} style={{width:46,height:46,objectFit:"contain"}} alt="Logo"/>
        <span style={{fontWeight:800,color:"#01236D",fontSize:22,letterSpacing:"-0.01em",marginRight:8,borderBottom:"3px solid #D0B16F",paddingBottom:3,lineHeight:1.1}}>B-PlanDIY</span>
          <span style={{display:"inline-flex",flexWrap:"wrap",gap:8,rowGap:8,paddingLeft:14,marginLeft:6,borderLeft:"1px solid #E3E8F0"}}>{AiAccessPill()}{BackupButtons()}</span>
          <span style={{marginLeft:"auto"}}/>{HelpChip()}
        {[
          {label:"Summary",action:function(){setShowDirection(true);setShowOutput(false);}},
          {label:"Cashflow",action:function(){setStepAndSave(4);setTimeout(function(){setPreviewTab("cashflow");},50);}},
        ].map(function(item){return <button key={item.label} onClick={item.action} style={Object.assign({fontFamily:"inherit",fontSize:14,fontWeight:700,padding:"11px 20px",borderRadius:10,cursor:"pointer",whiteSpace:"nowrap"}, Object.assign({background:"#01236D",color:"#fff",border:"1px solid #01236D"},(item.label==="Summary"&&step===stepDefs.length-1)?{boxShadow:"0 0 0 3px rgba(208,177,111,0.55)"}:{}))}>{item.label}</button>;})}
      </div>
      {BackupHelp()}{HelpCentre()}{StorageWarnings()}
      <div style={cardStyle}>
        {StepNav(step)}
        <div style={{fontSize:11,fontWeight:700,color:"#5A6C7E",letterSpacing:"0.09em",textTransform:"uppercase",marginBottom:8}}>{currentStep.label}</div>
        <div style={{fontSize:26,fontWeight:800,color:"#01236D",marginBottom:10,lineHeight:1.2,letterSpacing:"-0.01em"}}>{currentStep.title}<div style={{width:56,height:3,background:"#D0B16F",borderRadius:2,marginTop:9}}/></div>
        <div style={{fontSize:15,color:"#5A6C7E",marginBottom:26,lineHeight:1.6}}>{currentStep.desc}</div>
        {StepVideoBar(step+1)}
        {/* Steps 1-4: where you are inside the step, and the way through it.
            Step 5 renders its own, because its flow branches. */}
        {guided()&&swCount()>0&&(
          <div style={{background:"#fff",border:"1px solid #E3E8F0",borderRadius:12,padding:"12px 14px",marginBottom:20}}>
            <div style={{display:"flex",alignItems:"center",gap:10,flexWrap:"wrap",marginBottom:10}}>
              <span style={{fontSize:12,fontWeight:700,color:"#01236D",letterSpacing:"0.04em",textTransform:"uppercase"}}>
                Question {swIdx()+1} of {swCount()}
              </span>
              <span style={{fontSize:14,fontWeight:600,color:"#29384A"}}>{swNow().l}</span>
              {swNow().hint&&<span style={{fontSize:12.5,color:"#5A6C7E"}}>{swNow().hint}</span>}
              <button style={{marginLeft:"auto",fontFamily:"inherit",fontSize:12.5,color:"#01236D",background:"none",
                border:"none",cursor:"pointer",textDecoration:"underline",padding:0}}
                onClick={function(){chooseFinMode("all");}}>Show the whole form instead</button>
            </div>
            <div style={{display:"flex",gap:4,marginBottom:12}}>
              {stepFlow(step).map(function(q,idx){
                var done=idx<swIdx(), here=idx===swIdx();
                return <button key={q.id} title={q.l} aria-label={"Go to "+q.l}
                  onClick={function(){setQStep(idx);window.scrollTo(0,0);}}
                  style={{flex:1,height:6,borderRadius:3,border:"none",cursor:"pointer",padding:0,
                    background:here?"#01236D":done?"#1F7A7C":"#E3E8F0"}}/>;
              })}
            </div>
            <div style={{display:"flex",gap:10,alignItems:"center",flexWrap:"wrap"}}>
              {(swIdx()>0||step>0)&&(
                <button style={{fontFamily:"inherit",fontSize:14,fontWeight:600,padding:"10px 18px",borderRadius:9,
                  border:"1px solid #E3E8F0",background:"#fff",color:"#29384A",cursor:"pointer"}}
                  onClick={function(){swGo(-1);}}>&larr; {swIdx()>0?"Back":"Back to "+STEP_LABELS[step-1]}</button>
              )}
              <button style={{fontFamily:"inherit",fontSize:15,fontWeight:700,padding:"11px 26px",borderRadius:9,
                border:"none",background:swIdx()<swCount()-1?"#01236D":"#1F7A7C",
                color:"#fff",cursor:"pointer",marginLeft:"auto"}}
                onClick={function(){swGo(1);}}>
                {swIdx()<swCount()-1
                  ? "Next: "+swNext().l
                  : "On to "+STEP_LABELS[step+1]} &rarr;
              </button>
            </div>
          </div>
        )}
        {!guided()&&swCount()>0&&(
          <div style={{marginBottom:18}}>
            <button style={{fontFamily:"inherit",fontSize:13.5,fontWeight:600,padding:"9px 16px",borderRadius:9,
              border:"1px solid #E3E8F0",background:"#fff",color:"#01236D",cursor:"pointer"}}
              onClick={function(){chooseFinMode("guided");setQStep(0);}}>Take me through it one question at a time</button>
          </div>
        )}
        <div key={"stepbody-"+step+"-"+formVer}>{currentStep.render()}</div>
        <div style={{display:(step<stepDefs.length-1&&!guided())?"flex":"none",gap:10,alignItems:"center",marginTop:32,paddingTop:24,borderTop:"1px solid #E3E8F0"}}>
          {step>0&&<button style={{fontFamily:"inherit",fontSize:15,fontWeight:600,padding:"13px 22px",borderRadius:10,border:"1px solid #E3E8F0",background:"#fff",color:"#29384A",cursor:"pointer"}} onClick={function(){setStepAndSave(step-1);}}>&larr; Back</button>}
          {step<stepDefs.length-1&&(
            <button style={{fontFamily:"inherit",fontSize:16,fontWeight:700,padding:"14px 34px",borderRadius:10,border:"none",background:"#01236D",color:"#fff",cursor:"pointer",marginLeft:"auto",display:"inline-flex",alignItems:"center",gap:10}}
              onClick={function(){ step<stepDefs.length-1 ? setStepAndSave(step+1) : (setShowDirection(true),window.scrollTo(0,0)); }}>
              Next <span style={{fontSize:18,lineHeight:1}}>&rarr;</span>
            </button>
          )}
        </div>
      </div>
      <AppFooter/>
      {adminMsg&&<div style={{background:GREEN_LIGHT,border:"1px solid "+GREEN,borderRadius:6,padding:"10px 14px",marginTop:8,fontSize:13,color:GREEN_DARK}}>{adminMsg}</div>}
      {/* The admin panel was removed. Its password sat in the page source,
          and the "broadcast to all users" it guarded only ever wrote a
          message into the browser of whoever typed it - so it looked like
          a feature that reached customers and was not one. */}
      {showFeedback&&(
        <div className="bpd-overlay" style={{position:"fixed",top:0,left:0,right:0,bottom:0,background:"rgba(1,35,109,0.45)",display:"flex",alignItems:"center",justifyContent:"center",padding:16,zIndex:9998,overflowY:"auto"}}
          onClick={function(){setShowFeedback(false);}}>
          <div style={{background:"#fff",borderRadius:12,maxWidth:460,width:"100%",padding:"20px 22px",boxShadow:"0 10px 40px rgba(0,0,0,0.25)",margin:"auto"}}
            onClick={function(e){e.stopPropagation();}}>
            <div style={{fontSize:15,fontWeight:700,color:"#01236D",marginBottom:12}}>Give feedback</div>
            <div style={{background:"#FCFCFA",borderRadius:6,padding:16,marginTop:8,border:"1px solid #E3E8F0"}}>
          {fbDone?<div style={{textAlign:"center",color:"#1F7A7C",fontSize:15,fontWeight:600,padding:"8px 0"}}>Thank you for your feedback!</div>:(
            <div>
              <div style={{fontSize:13,fontWeight:500,color:"#29384A",marginBottom:8}}>How would you rate your experience?</div>
              <div style={{display:"flex",gap:6,marginBottom:12}}>
                {[1,2,3,4,5].map(function(n){return <button key={n} onClick={function(){setFbRating(n);}} style={{fontFamily:"inherit",fontSize:18,background:"none",border:"none",cursor:"pointer",color:n<=fbRating?"#D0B16F":"#E3E8F0",padding:"2px 4px"}}>{n<=fbRating?"★":"☆"}</button>;})}
              </div>
              <textarea rows={1} ref={growRef} onInput={growOn} style={ta(3)} placeholder="Any comments? (optional)" value={fbText} onChange={function(e){setFbText(e.target.value);}}/>
              <input key="fb-email" autoComplete="email" type="email" style={{...inp,marginTop:8}} placeholder="Your email (optional - so we can follow up)" value={fbEmail} onChange={function(e){setFbEmail(e.target.value);}}/>
              {fbErr&&(
                <div role="alert" style={{marginTop:10,background:"#FDEEEB",border:"1px solid #F2CFC7",borderRadius:8,padding:"11px 13px",fontSize:13,lineHeight:1.55,color:"#8C3A2B"}}>
                  <strong>That did not send.</strong> Please email your feedback to <a href="mailto:support@b-plandiy.com" style={{color:"#8C3A2B"}}>support@b-plandiy.com</a> instead &mdash; we would still like to hear it.
                  <div style={{marginTop:5,fontSize:12,opacity:0.85}}>Reason: {fbErr}</div>
                </div>
              )}
              <div style={{display:"flex",gap:8,marginTop:8}}>
                <button style={Object.assign({},btnSm,{background:"#01236D",color:"#fff",border:"none"})} onClick={submitFeedback} disabled={fbLoad||(!fbText.trim()&&fbRating===0)}>{fbLoad?"Sending...":(fbErr?"Try again":"Send Feedback")}</button>
                <button style={btnSm} onClick={function(){setShowFeedback(false);setFbText("");setFbRating(0);setFbEmail("");}}>Cancel</button>
              </div>
            </div>
          )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
